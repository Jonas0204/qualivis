import type { View } from '@qualivis/core';
import { fireEvent, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { componentIdAtom, fullScreenAtom } from '../../../state/viewAtoms';
import { chooseOption, chosenLabel } from '../../../test/nativeSelect';
import { renderWithState } from '../../../test/renderWithState';
import { initial } from '../../../test/TestProvider';
import { GraphActions } from '../GraphActions';

type Overrides = Partial<{
    clusterAvailable: boolean;
    clusterVisible: boolean;
    fullScreen: boolean;
    zoomPercent: number;
    layoutRunning: boolean;
}>;

const draw = (view: View, overrides: Overrides = {}) => {
    const callbacks = {
        onClusterVisibleChange: vi.fn(),
        onSizeMetricChange: vi.fn(),
        onActualSize: vi.fn(),
        onFit: vi.fn(),
        onStopLayout: vi.fn(),
    };
    const rendered = renderWithState(
        <GraphActions
            view={view}
            layout={{
                running: overrides.layoutRunning ?? false,
                onStop: callbacks.onStopLayout,
            }}
            cluster={{
                available: overrides.clusterAvailable ?? true,
                visible: overrides.clusterVisible ?? false,
                onVisibleChange: callbacks.onClusterVisibleChange,
            }}
            sizeMetric={{ value: 'sloc.physical', onChange: callbacks.onSizeMetricChange }}
            zoom={{
                percent: overrides.zoomPercent ?? 50,
                onActualSize: callbacks.onActualSize,
                onFit: callbacks.onFit,
            }}
        />,
        {
            initialValues: [
                initial(componentIdAtom, view === 'component' ? '/app.tsx#App' : undefined),
                initial(fullScreenAtom, overrides.fullScreen ?? false),
            ],
        }
    );
    // Queries in this render only: a test may draw several times.
    return { ...within(rendered.container), store: rendered.store, ...callbacks };
};

// The controls are found by their tooltips (aria-describedby of the Tooltip).
const withTooltip = (description: string) => ({ description });

describe('GraphActions', () => {
    it('lists the metrics of the view and reports another one', () => {
        const { getByRole, getAllByRole, onSizeMetricChange } = draw('component');
        const select = getByRole('combobox', withTooltip('Node size metric'));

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

    it('shows the stop button only while the layout runs', () => {
        const { getByRole, onStopLayout } = draw('app', { layoutRunning: true });

        fireEvent.click(getByRole('button', withTooltip('Stop layout')));
        expect(onStopLayout).toHaveBeenCalledTimes(1);

        expect(draw('app').queryByRole('button', withTooltip('Stop layout'))).toBeNull();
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

    it('zooms to 100 % and to fit with labels and tooltips of the legacy app', () => {
        const { getByRole, onActualSize, onFit } = draw('app');

        const actualSize = getByRole('button', withTooltip('Zoom to 100%'));
        expect(actualSize.textContent).toBe('50%');
        fireEvent.click(actualSize);
        expect(onActualSize).toHaveBeenCalledTimes(1);

        fireEvent.click(getByRole('button', withTooltip('Zoom to fit')));
        expect(onFit).toHaveBeenCalledTimes(1);
    });

    it('shows 100 % for a zoom of 0 %, as the legacy app did', () => {
        expect(
            draw('app', { zoomPercent: 0 }).getByRole('button', withTooltip('Zoom to 100%'))
                .textContent
        ).toBe('100%');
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
