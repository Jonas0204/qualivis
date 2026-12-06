import type { View } from '@qualivis/core';
import { act, fireEvent, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { perfSnapshot, resetPerfStats } from '../../../lib/perfStats';
import { componentIdAtom } from '../../../state/componentIdAtom';
import { fullScreenAtom } from '../../../state/viewAtoms';
import { chooseOption, chosenLabel } from '../../../test/nativeSelect';
import { renderWithState } from '../../../test/renderWithState';
import { initial } from '../../../test/TestProvider';
import { GraphActions } from '../GraphActions';
import { createStore } from '../scene/store';

type Overrides = Partial<{
    clusterAvailable: boolean;
    clusterVisible: boolean;
    fullScreen: boolean;
    zoomPercent: number;
    layoutRunning: boolean;
    singleComponent: boolean;
    /** An id in the URL that the analysis does not know: the app view. */
    unknownId: boolean;
}>;

const draw = (view: View, overrides: Overrides = {}) => {
    // A project with one component shows its graph without an id.
    const hasId = (view === 'component' && !overrides.singleComponent) || overrides.unknownId;
    const scene = {
        running: createStore(overrides.layoutRunning ?? false),
        percent: createStore(overrides.zoomPercent ?? 50),
        zoomTo100: vi.fn(),
        zoomToFit: vi.fn(),
        halt: vi.fn(),
    };
    const callbacks = { onClusterVisibleChange: vi.fn(), onSizeMetricChange: vi.fn() };
    const rendered = renderWithState(
        <GraphActions
            scene={scene}
            view={view}
            cluster={{
                available: overrides.clusterAvailable ?? true,
                visible: overrides.clusterVisible ?? false,
                onVisibleChange: callbacks.onClusterVisibleChange,
            }}
            sizeMetric={{ value: 'loc', onChange: callbacks.onSizeMetricChange }}
        />,
        {
            initialValues: [
                initial(componentIdAtom, hasId ? '/app.tsx#App' : undefined),
                initial(fullScreenAtom, overrides.fullScreen ?? false),
            ],
        }
    );
    // Queries in this render only: a test may draw several times.
    return { ...within(rendered.container), store: rendered.store, scene, ...callbacks };
};

// The controls are found by their tooltips (aria-describedby of the QualiTooltip).
const withTooltip = (description: string) => ({ description });

describe('GraphActions', () => {
    it('lists the metrics of the view and reports another one', () => {
        const { getByRole, getAllByRole, onSizeMetricChange } = draw('component');
        const select = getByRole('combobox', withTooltip('Node size metric'));

        // Without the component-only metrics in the component view.
        expect(
            draw('app')
                .getAllByRole('option')
                .map(option => option.textContent)
        ).toEqual([
            'Lines of Code',
            'Lines of JSX Code',
            'Maximum JSX nesting',
            'Cyclomatic Complexity',
            'Halstead Difficulty',
            'Halstead Bugs',
            'Parameter Count',
        ]);
        expect(chosenLabel(select)).toBe('Lines of Code');
        expect(getAllByRole('option')).toHaveLength(5);
        chooseOption(select, 'Cyclomatic Complexity');
        expect(onSizeMetricChange).toHaveBeenCalledWith('cyclomatic');
    });

    it('goes back to the app graph, a button shown only in the component view', () => {
        const { getByRole, store } = draw('component');

        fireEvent.click(getByRole('button', withTooltip('Back to app graph')));
        expect(store.get(componentIdAtom)).toBeUndefined();

        expect(draw('app').queryByRole('button', withTooltip('Back to app graph'))).toBeNull();
    });

    it('has no back button in a project with one component', () => {
        const { queryByRole } = draw('component', { singleComponent: true });

        expect(queryByRole('button', withTooltip('Back to app graph'))).toBeNull();
    });

    it('has no back button in the app view of an unknown id', () => {
        const { queryByRole } = draw('app', { unknownId: true });

        expect(queryByRole('button', withTooltip('Back to app graph'))).toBeNull();
    });

    it('shows the stop button only while the layout runs', () => {
        const { getByRole, queryByRole, scene } = draw('app', { layoutRunning: true });

        fireEvent.click(getByRole('button', withTooltip('Stop layout')));
        expect(scene.halt).toHaveBeenCalledTimes(1);

        act(() => scene.running.set(false));
        expect(queryByRole('button', withTooltip('Stop layout'))).toBeNull();
    });

    it('shows the cluster button only when the graph has clusters', () => {
        const { getByRole, onClusterVisibleChange } = draw('component', { clusterVisible: true });

        const cluster = getByRole('button', { name: 'Toggle cluster' });
        expect(cluster.getAttribute('aria-pressed')).toBe('true');
        fireEvent.click(cluster);
        expect(onClusterVisibleChange).toHaveBeenCalledWith(false);

        expect(
            draw('component', { clusterAvailable: false }).queryByRole('button', {
                name: 'Toggle cluster',
            })
        ).toBeNull();
    });

    it('zooms to 100 % and to fit, with labels and tooltips', () => {
        const { getByRole, scene } = draw('app');

        const actualSize = getByRole('button', withTooltip('Zoom to 100%'));
        expect(actualSize.textContent).toBe('50%');
        fireEvent.click(actualSize);
        expect(scene.zoomTo100).toHaveBeenCalledTimes(1);

        fireEvent.click(getByRole('button', withTooltip('Zoom to fit')));
        expect(scene.zoomToFit).toHaveBeenCalledTimes(1);
    });

    it('renders only the zoom button when the zoom level changes', () => {
        const { getByRole, scene } = draw('app');
        resetPerfStats();

        act(() => scene.percent.set(75));

        expect(getByRole('button', withTooltip('Zoom to 100%')).textContent).toBe('75%');
        expect(perfSnapshot().counts).toEqual({ 'render.ZoomPercentButton': 1 });
    });

    it('shows 0 % for a zoom below 0.5 %', () => {
        expect(
            draw('app', { zoomPercent: 0 }).getByRole('button', withTooltip('Zoom to 100%'))
                .textContent
        ).toBe('0%');
    });

    it('switches full screen, with icon and tooltip of the state', () => {
        const { getByRole, store } = draw('app');
        const enter = getByRole('button', withTooltip('Enter fullscreen'));

        expect(enter.textContent).toBe('fullscreen');
        fireEvent.click(enter);
        expect(store.get(fullScreenAtom)).toBe(true);

        const exit = getByRole('button', withTooltip('Exit fullscreen'));
        expect(exit.textContent).toBe('fullscreen_exit');
        fireEvent.click(exit);
        expect(store.get(fullScreenAtom)).toBe(false);
    });
});
