import { analyzeProject, defaultSettings, type VisualNode } from '@qualivis/core';
import { act, fireEvent } from '@testing-library/react';
import { StrictMode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { perfSnapshot, resetPerfStats } from '../../../lib/perfStats';
import { analysisAtom, initialAnalysisState } from '../../../state/analysisAtoms';
import { selectionAtom } from '../../../state/selectionAtoms';
import { componentIdAtom, fullScreenAtom } from '../../../state/viewAtoms';
import { fakeLayout } from '../../../test/fakeLayout';
import { loadFixture } from '../../../test/fixtures';
import { chooseOption } from '../../../test/nativeSelect';
import { renderWithState } from '../../../test/renderWithState';
import { svgMarkup } from '../../../test/svgSnapshot';
import { type InitialAtomValue, initial } from '../../../test/TestProvider';
import { type GraphOptions, GraphView } from '../GraphView';

const result = analyzeProject(loadFixture('mini'));
const done = initial(analysisAtom, { ...initialAnalysisState, status: 'done', result });
const appId = '/mini/src/App.js#App';

// jsdom has no layout: fixed sizes for zoom to fit (k = 0.95 · 300 / 100) and for the labels.
const measure = {
    bounds: () => ({ x: 0, y: 0, width: 100, height: 100 }),
    viewport: () => ({ width: 400, height: 300 }),
};
const fitted = { k: 2.85, x: 57.5, y: 7.5 };
const unzoomed = { k: 1, x: 0, y: 0 };

/** The transform of the zoom group, rounded to two decimals. */
const zoomOf = (container: HTMLElement) => {
    const transform = container.querySelector('g.zoom-group')?.getAttribute('transform') ?? '';
    const [x, y, k] = Array.from(
        transform.matchAll(/-?[\d.]+/g),
        ([n]) => Math.round(Number(n) * 100) / 100
    );
    return { k, x, y };
};

/** Every label on the same spot: all but the last one overlap a later one. */
const measureLabel = () => ({ x: 0, y: 0, width: 40, height: 14 });

const draw = ({
    settings = defaultSettings,
    initialValues = [done],
    strict = false,
}: {
    settings?: GraphOptions;
    initialValues?: InitialAtomValue[];
    strict?: boolean;
} = {}) => {
    const layout = fakeLayout();
    const ui = (shown: GraphOptions) => (
        <GraphView
            createLayout={layout.createLayout}
            settings={shown}
            measure={measure}
            measureLabel={measureLabel}
        />
    );
    const rendered = renderWithState(
        strict ? <StrictMode>{ui(settings)}</StrictMode> : ui(settings),
        {
            initialValues,
        }
    );
    const { container } = rendered;
    const svg = () => container.querySelector<SVGSVGElement>('svg.qv-graph');
    const groups = () => Array.from(container.querySelectorAll<SVGGElement>('g.node'));
    const group = (label: string) => {
        const found = groups().find(
            each => each.querySelector('text > tspan')?.textContent === label
        );
        if (!found) {
            throw new Error(`no node ${label}`);
        }
        return found;
    };
    const overlay = (label: string) =>
        group(label).querySelector('[data-part="overlay"]') as Element;
    return {
        ...rendered,
        layout,
        svg,
        groups,
        group,
        overlay,
        zoom: () => zoomOf(container),
        opacities: () => groups().map(each => each.style.opacity),
        hiddenLabels: () =>
            groups().filter(each => each.querySelector(':scope > title') !== null).length,
        /** Opacity of the group of the links that fade. */
        linkFade: () => container.querySelector<SVGGElement>('g.links > g + g')?.style.opacity,
        rerender: (next: GraphOptions) => rendered.rerender(ui(next)),
    };
};

const end = (engine: { end: () => void }) => act(() => engine.end());
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const pan = (svg: Element, dx: number, dy: number) => {
    fireEvent.pointerDown(svg, { pointerId: 1, clientX: 0, clientY: 0 });
    fireEvent.pointerMove(window, { pointerId: 1, clientX: dx, clientY: dy });
    fireEvent.pointerUp(window, { pointerId: 1, clientX: dx, clientY: dy });
};

describe('GraphView', () => {
    beforeEach(() => {
        vi.useFakeTimers({
            toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'setTimeout', 'clearTimeout'],
        });
        vi.spyOn(console, 'error').mockImplementation(() => {});
    });
    afterEach(() => {
        // A pan or drag swallows the next click until the next task (suppressNextClick).
        vi.runOnlyPendingTimers();
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it('draws the graph and fits it in after the first end of a run only (G17)', async () => {
        const { layout, svg, zoom } = draw();
        expect(zoom()).toEqual(unzoomed);

        end(layout.last());
        wait(300);
        expect(zoom()).toEqual(fitted);
        // The ids of the defs depend on how many graphs were drawn before.
        const markup = svgMarkup(svg() as Element).replace(/(qv-arrowhead|qv-hatch)-[\w-]+/g, '$1');
        await expect(markup).toMatchFileSnapshot('__snapshots__/GraphView.mini.svg');

        // A later end, e.g. after dragging, leaves the zoom alone.
        pan(svg() as Element, 10, 0);
        end(layout.last());
        wait(300);
        expect(zoom()).toEqual({ ...fitted, x: 67.5 });
    });

    it('keeps the zoom at the end without "auto zoom", but fits in on full screen (G17, G13)', () => {
        const { layout, store, zoom } = draw({ settings: { ...defaultSettings, autoZoom: false } });

        end(layout.last());
        wait(300);
        expect(zoom()).toEqual(unzoomed);

        act(() => store.set(fullScreenAtom, true));
        wait(300);
        expect(zoom()).toEqual(fitted);
    });

    it('moves the drawn nodes in a layout frame without rendering (P08-S09)', () => {
        const { layout, groups } = draw();
        resetPerfStats();

        act(() => layout.last().tick(node => Object.assign(node, { x: 42, y: 7 })));
        expect(groups()[0]?.getAttribute('transform')).not.toBe('translate(42, 7)');
        act(() => vi.advanceTimersToNextFrame());

        expect(groups()[0]?.getAttribute('transform')).toBe('translate(42, 7)');
        expect(perfSnapshot().counts).toEqual({});
    });

    it('renders neither on pan and wheel nor on fading; a selection renders its nodes (§4)', () => {
        const { layout, svg, overlay, group } = draw();
        end(layout.last());
        wait(300);
        resetPerfStats();

        pan(svg() as Element, 10, 10);
        // The click after a pan is swallowed until the next task.
        wait(1);
        fireEvent.click(group('Header'));
        expect(perfSnapshot().counts).toEqual({});

        fireEvent.wheel(svg() as Element, { deltaY: -500 });
        expect(perfSnapshot().counts).toEqual({ 'render.ZoomPercentButton': 1 });

        resetPerfStats();
        fireEvent.click(overlay('Header'));
        expect(perfSnapshot().counts['render.GraphNode']).toBe(1);
    });

    it('shows the stop button while the layout runs and halts it', () => {
        const { layout, getByRole, queryByRole } = draw();
        const stop = () => queryByRole('button', { description: 'Stop layout' });
        expect(stop()).toBeNull();

        act(() => layout.last().tick());
        fireEvent.click(getByRole('button', { description: 'Stop layout' }));

        expect(layout.last().halts).toBe(1);
        expect(stop()).toBeNull();
    });

    it('runs one engine in StrictMode and leaves no timer after an unmount mid-run', () => {
        const { layout, svg, unmount } = draw({ strict: true });
        act(() => layout.last().tick());
        fireEvent.wheel(svg() as Element, { deltaY: -500 });

        expect(layout.engines.filter(engine => !engine.stopped)).toHaveLength(1);
        unmount();

        expect(layout.engines.every(engine => engine.stopped)).toBe(true);
        expect(vi.getTimerCount()).toBe(0);
    });

    // StrictMode attaches the refs of a newly drawn canvas twice, after the run has started; the
    // links must survive the detach in between (seen only with the dev server).
    it('draws the links of a graph that comes after the view in StrictMode', () => {
        const { layout, store, container } = draw({ strict: true, initialValues: [] });
        act(() => store.set(analysisAtom, { ...initialAnalysisState, status: 'done', result }));
        end(layout.last());

        const paths = Array.from(container.querySelectorAll('g.links path'), path =>
            path.getAttribute('d')
        );
        expect(paths.some(data => data !== null && data.length > 0)).toBe(true);
    });

    it('selects and fades on a click on a node, shows all on a click on the background (G1, G7)', () => {
        const { store, svg, overlay, opacities, linkFade } = draw();

        fireEvent.click(overlay('App'));
        expect(store.get(selectionAtom)?.map(node => node.id)).toEqual([appId]);
        expect(opacities()).toContain('0.1');
        expect(linkFade()).toBe('0.1');

        fireEvent.click(svg() as Element);
        expect(store.get(selectionAtom)).toBeNull();
        expect(opacities().every(opacity => opacity === '')).toBe(true);
        expect(linkFade()).toBe('');
    });

    it('selects the function of a preview circle and fades to its node, Ctrl removes nothing (G4)', () => {
        const { store, group, groups, opacities } = draw();
        const count = groups().length;
        const preview = group('App').querySelector('[data-function="0"]') as Element;

        fireEvent.click(preview, { ctrlKey: true });

        const [selected] = store.get(selectionAtom) ?? [];
        expect(selected?.id).toBe(preview.querySelector('title')?.textContent);
        expect(selected?.icons).toBeUndefined();
        expect(opacities()).toContain('0.1');
        expect(groups()).toHaveLength(count);
    });

    it('fades while the pointer is over a node with Ctrl held (G6)', () => {
        const { svg, group, overlay, opacities } = draw();
        const app = group('App');

        fireEvent.pointerOver(overlay('App'), { ctrlKey: true, relatedTarget: svg() });
        expect(opacities()).toContain('0.1');
        // Within the node nothing changes.
        fireEvent.pointerOut(overlay('App'), { ctrlKey: true, relatedTarget: app.firstChild });
        expect(opacities()).toContain('0.1');

        fireEvent.pointerOut(overlay('App'), { ctrlKey: true, relatedTarget: svg() });
        expect(opacities().every(opacity => opacity === '')).toBe(true);
    });

    it('removes a node with Ctrl+click from this graph and goes on from the positions (G5)', () => {
        const { layout, store, groups, overlay } = draw();
        const before = groups();
        const middle = before[Math.floor(before.length / 2)] as SVGGElement;
        const label = middle.querySelector('text > tspan')?.textContent ?? '';
        const kept = before.filter(each => each !== middle);
        const transforms = kept.map(each => each.getAttribute('transform'));

        fireEvent.click(overlay(label), { ctrlKey: true });

        // The same groups at the same positions, without fading or selection.
        expect(groups()).toEqual(kept);
        expect(groups().map(each => each.getAttribute('transform'))).toEqual(transforms);
        expect(store.get(selectionAtom)).toBeNull();
        expect(layout.engines).toHaveLength(2);
        // Index contract: each group still belongs to its node, for clicks and labels.
        const nodes = layout.last().options.nodes as VisualNode[];
        expect(groups().map(each => each.querySelector('text > tspan')?.textContent)).toEqual(
            nodes.map(node => node.label || node.id)
        );
        fireEvent.click(groups()[0]?.querySelector('[data-part="overlay"]') as Element);
        expect(store.get(selectionAtom)?.[0]?.id).toBe(nodes[0]?.id);

        // Another graph shows all nodes again.
        act(() => store.set(componentIdAtom, appId));
        act(() => store.set(componentIdAtom, undefined));
        expect(groups()).toHaveLength(before.length);
    });

    it('hides overlapping labels 250 ms after the end, all shown again on a restart (G18)', () => {
        // Without zoom to fit, whose zoom changes would measure again later.
        const { layout, getByRole, groups, hiddenLabels } = draw({
            settings: { ...defaultSettings, autoZoom: false },
        });

        end(layout.last());
        wait(249);
        expect(hiddenLabels()).toBe(0);
        wait(1);
        expect(hiddenLabels()).toBe(groups().length - 1);

        chooseOption(getByRole('combobox', { description: 'Node size metric' }), 'Halstead Bugs');
        expect(hiddenLabels()).toBe(0);
    });

    it('restarts without fading, hidden labels and zoom sizes, with the same groups', () => {
        const { layout, svg, getByRole, groups, overlay, opacities, hiddenLabels, container } =
            draw();
        end(layout.last());
        wait(300);
        fireEvent.wheel(svg() as Element, { deltaY: -500 });
        wait(300);
        fireEvent.click(overlay('App'));
        const zoomGroup = container.querySelector<SVGGElement>('g.zoom-group');
        expect(zoomGroup?.style.getPropertyValue('--qv-label-font-size')).not.toBe('14px');
        const before = groups();

        const select = getByRole('combobox', { description: 'Node size metric' });
        select.focus();
        chooseOption(select, 'Halstead Bugs');

        expect(groups()).toEqual(before);
        expect(opacities().every(opacity => opacity === '')).toBe(true);
        expect(hiddenLabels()).toBe(0);
        expect(zoomGroup?.style.getPropertyValue('--qv-label-font-size')).toBe('14px');
        // B3: the action bar stays, and so does the focus.
        expect(document.activeElement).toBe(select);
        // jsdom has no popover for the tooltip of the focused select.
        act(() => select.blur());
    });

    it('shows a view again as it was left, also after an engine change (ADR-011 A22)', () => {
        const { layout, store, svg, zoom, rerender } = draw();
        end(layout.last());
        wait(300);
        pan(svg() as Element, 10, 0);
        const left = zoom();

        act(() => store.set(componentIdAtom, appId));
        pan(svg() as Element, 50, 0);
        act(() => store.set(componentIdAtom, undefined));
        expect(zoom()).toEqual(left);
        expect(layout.last().options.restore).toEqual({ running: false });
        end(layout.last());
        wait(300);
        expect(zoom()).toEqual(left);

        // Another engine keeps the zoom it has, not the saved one.
        pan(svg() as Element, 10, 0);
        const [old, current] = layout.engines.slice(-2);
        rerender({ ...defaultSettings, colaLayout: false });
        expect(layout.last().method).toBe('force');
        expect(zoom()).toEqual({ ...fitted, x: 77.5 });
        // The old engine stops; the new one goes on with the same node objects.
        expect(old?.stopped).toBe(true);
        expect(current?.stopped).toBe(true);
        expect(layout.last().options.nodes).toBe(current?.options.nodes);
    });

    it('drags a node without panning and without fading; a restart lets go of it', () => {
        const { layout, svg, groups, overlay, zoom, opacities, getByRole } = draw();
        const engine = layout.last();
        const first = engine.options.nodes[0];
        const grabbed = groups()[0]?.querySelector('[data-part="overlay"]') as Element;

        fireEvent.pointerDown(grabbed, { pointerId: 1, clientX: 0, clientY: 0 });
        fireEvent.pointerMove(window, { pointerId: 1, clientX: 30, clientY: 40 });
        fireEvent.pointerOver(overlay('App'), { ctrlKey: true, relatedTarget: svg() });

        expect(engine.drags).toEqual([`drag ${first?.id} 30 40`]);
        expect(zoom()).toEqual(unzoomed);
        expect(opacities().every(opacity => opacity === '')).toBe(true);

        // A restart while the node is held must not leave it pinned.
        chooseOption(getByRole('combobox', { description: 'Node size metric' }), 'Halstead Bugs');
        expect(engine.drags.at(-1)).toBe(`dragEnd ${first?.id} false`);
    });

    it('draws the arrow heads for the link width the zoom sets', () => {
        const { layout, svg, container } = draw();
        end(layout.last());
        wait(300);
        const heads = () =>
            container
                .querySelector('g.links > g:first-child > path:nth-child(3)')
                ?.getAttribute('d');
        const fittedHeads = heads();

        fireEvent.wheel(svg() as Element, { deltaY: -500 });
        wait(16);

        expect(heads()).not.toBe(fittedHeads);
    });

    it('keeps position and fading of a node when React renders it', () => {
        const { layout, store, groups, overlay } = draw();
        fireEvent.click(overlay('App'));
        const index = groups().findIndex(each => each.style.opacity === '0.1');
        const faded = groups()[index];
        const written = [faded?.getAttribute('transform'), faded?.style.opacity];
        const id = layout.last().options.nodes[index]?.id ?? '';
        resetPerfStats();

        act(() => store.set(selectionAtom, [{ id }]));

        // Only the node selected before and the one selected now.
        expect(perfSnapshot().counts).toEqual({ 'render.GraphNodes': 1, 'render.GraphNode': 2 });
        expect([faded?.getAttribute('transform'), faded?.style.opacity]).toEqual(written);
    });

    it('selects the file of a component view, also when the result comes later (N10)', () => {
        const { store } = draw({
            initialValues: [initial(componentIdAtom, appId)],
        });
        expect(store.get(selectionAtom)).toBeNull();

        act(() => store.set(analysisAtom, { ...initialAnalysisState, status: 'done', result }));

        expect(store.get(selectionAtom)?.map(node => node.id)).toContain(appId);
    });
});
