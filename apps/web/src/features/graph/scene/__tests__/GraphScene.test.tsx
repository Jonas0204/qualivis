import type { VisualLink, VisualNode } from '@qualivis/core';
import { act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ViewGraph } from '../../../../state/selectViewGraph';
import { fakeLayout } from '../../../../test/fakeLayout';
import { renderWithState } from '../../../../test/renderWithState';
import { GraphCanvas } from '../../canvas/GraphCanvas';
import { largeGraph } from '../../layout/largeGraph';
import { GraphScene } from '../GraphScene';

const node = (index: number): VisualNode => ({
    id: `n${index}`,
    width: 20,
    height: 20,
    warn: false,
    error: false,
    type: 'component',
});

/**
 * A graph laid out in a web worker (largeGraph), drawn in a 400 × 300 SVG without zoom. The fake
 * engine puts the nodes in a row, 100 apart: most of them lie outside of the area in sight.
 */
const drawLarge = () => {
    const nodes = Array.from({ length: largeGraph.workerNodes }, (_, index) => node(index));
    const links: VisualLink[] = nodes.slice(1).map((target, index) => ({
        source: nodes[index] as VisualNode,
        target,
    }));
    const layout = fakeLayout();
    const scene = new GraphScene({
        createLayout: layout.createLayout,
        measure: {
            bounds: () => ({ x: 0, y: 0, width: 100, height: 100 }),
            viewport: () => ({ width: 400, height: 300 }),
        },
        views: new WeakMap(),
        actions: {
            selectNode: vi.fn(),
            deselect: vi.fn(),
            openComponent: vi.fn(),
            removeNode: vi.fn(),
        },
    });
    const { container } = renderWithState(
        <GraphCanvas
            scene={scene}
            nodes={nodes}
            view="component"
            options={{ text: false, currentSizeMetricErrorHighlighting: false }}
            showCluster={false}
            selected={new Set()}
        />
    );
    const model = { nodes, links, hasCluster: false, constraints: [] };
    const viewGraph = { view: 'component' } as ViewGraph;
    const sizing = { sizeMetric: 'sloc.physical', nodeSizesBasedOnMetrics: true };
    act(() => {
        scene.startRun({
            shown: { viewGraph, removedIds: [], sizing, model, restored: undefined },
            method: 'force',
        });
    });
    const shown = () =>
        Array.from(container.querySelectorAll<SVGGElement>('g.node')).filter(
            group => group.style.display !== 'none'
        ).length;
    const lines = () => container.querySelector('g.links path')?.getAttribute('d') ?? '';
    return { layout, shown, lines };
};

describe('GraphScene with a large graph', () => {
    beforeEach(() => {
        vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame'] });
    });
    afterEach(() => {
        vi.useRealTimers();
    });

    it('shows every node at its start position at once, before the first layout frame', () => {
        const { layout, shown } = drawLarge();

        expect(shown()).toBe(largeGraph.workerNodes);
        expect(layout.last().options).toMatchObject({ width: 400, height: 300 });
    });

    it('draws only what is in sight while the layout runs, and everything at the end (P08-S09)', () => {
        const { layout, shown, lines } = drawLarge();
        const allLines = lines().split('M').length;

        act(() => {
            layout.last().tick();
            vi.advanceTimersToNextFrame();
        });
        // In sight plus 300 units of margin: x up to 700, so the nodes 0 to 7.
        expect(shown()).toBe(8);
        expect(lines().split('M').length).toBeLessThan(allLines);

        act(() => layout.last().end());
        expect(shown()).toBe(largeGraph.workerNodes);
        expect(lines().split('M').length).toBe(allLines);
    });
});
