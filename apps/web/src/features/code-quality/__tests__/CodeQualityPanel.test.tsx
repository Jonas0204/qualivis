import { analyzeProject, metricIds, type Unit } from '@qualivis/core';
import { act, fireEvent } from '@testing-library/react';
import { createStore } from 'jotai';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { analysisAtom } from '../../../state/analysisAtoms';
import { selectUnitAtom } from '../../../state/selectionAtoms';
import { doneAnalysis } from '../../../test/doneAnalysis';
import { loadFixture } from '../../../test/fixtures';
import { renderWithState } from '../../../test/renderWithState';
import { component, fn, metrics } from '../../../test/units';
import { CodeQualityPanel } from '../CodeQualityPanel';
import { metricExplanations } from '../metricExplanations';

const mini = analyzeProject(loadFixture('mini'));

const renderMetrics = metrics({
    loc: 34,
    logicalLoc: 20,
    cyclomatic: 3,
    halsteadDifficulty: 34.286,
    halsteadBugs: 0.373,
    params: 0,
});

/** The render method of a class component, with its own thresholds. */
const renderFunction = fn('render', {
    kind: 'ClassComponent',
    special: true,
    returnsJSX: true,
    isUsingThis: true,
    metrics: renderMetrics,
});

/** Width of the fill of a meter (the bar of a metric). */
const fillWidth = (meter: HTMLElement | undefined) =>
    meter?.querySelector<HTMLElement>('div')?.style.width;

const drawPanel = (unit?: Unit) => {
    const store = createStore();
    store.set(analysisAtom, doneAnalysis(mini));
    if (unit) {
        store.set(selectUnitAtom, unit);
    }
    return renderWithState(<CodeQualityPanel />, { store });
};

describe('CodeQualityPanel', () => {
    beforeEach(() => {
        vi.spyOn(console, 'error').mockImplementation(() => {});
    });
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('shows only the heading without a selection', () => {
        const { getByRole, queryAllByRole } = drawPanel();

        expect(getByRole('heading').textContent).toBe('Code Quality');
        expect(queryAllByRole('meter')).toHaveLength(0);
    });

    it('shows name, metric bars and the hints of the selected unit', () => {
        const { getByRole, getAllByRole, getByText } = drawPanel(renderFunction);

        expect(getByRole('heading').textContent).toBe('Code Quality render');
        const meters = getAllByRole('meter');
        // innerFunction: no thresholds for the two JSX metrics.
        expect(meters.map(meter => meter.getAttribute('aria-label'))).toEqual([
            'Lines of Code',
            'Cyclomatic Complexity',
            'Halstead Difficulty',
            'Halstead Bugs',
            'Parameter Count',
        ]);
        // render: 60 lines; 34 / 60 is below 80 %.
        const lines = meters[0];
        expect(lines?.getAttribute('aria-valuenow')).toBe('34');
        expect(lines?.getAttribute('aria-valuemax')).toBe('60');
        expect(fillWidth(lines)).toBe(`${(34 / 60) * 100}%`);
        expect(lines?.parentElement?.getAttribute('data-level')).toBe('ok');
        // The description of the metric opens its explanation.
        expect(
            getByRole('region', { name: 'About Lines of Code' }).querySelector('p')?.textContent
        ).toBe('The number of lines of code including comments.');
        // The value as the report has it; value/threshold is the meter text.
        expect(getByText('34.286')).toBeTruthy();
        // render has its own thresholds: difficulty 22.5, so 34.286 is over it.
        expect(meters[2]?.getAttribute('aria-valuetext')).toBe('34.286/22.5');
        expect(meters[2]?.parentElement?.getAttribute('data-level')).toBe('error');

        expect(getByRole('list', { name: 'Hints' }).textContent).toBe(
            'warningThis function exceeds at least one metric threshold. A solution might be to split it into smaller functions.'
        );
    });

    it('explains a metric with its formula and thresholds on a click on its name', () => {
        const { getByRole, getByText } = drawPanel(renderFunction);
        const toggle = getByText('Halstead Difficulty').closest('summary');
        const item = toggle?.closest('details');
        expect(item?.open).toBe(false);

        fireEvent.click(toggle as HTMLElement);

        expect(item?.open).toBe(true);
        const explanation = getByRole('region', { name: 'About Halstead Difficulty' });
        expect(item?.contains(explanation)).toBe(true);
        expect(explanation.querySelector('pre')?.textContent).toBe(
            'D = (n1 / 2) × (N2 / n2)\nn1 = distinct operators, n2 = distinct operands\nN2 = all uses of operands'
        );
        // render: threshold 22.5, value 34.286 → 152 %.
        expect(explanation.lastElementChild?.textContent).toBe(
            'Threshold here 22.5 (value 152 %): yellow from 18, red from 22.5. Defaults: ' +
                'component 50, inner function 15, render 22.5.'
        );

        fireEvent.click(toggle as HTMLElement);
        expect(item?.open).toBe(false);
    });

    it('has an explanation for every metric of the panel', () => {
        for (const id of metricIds) {
            const explanation = metricExplanations[id];
            expect(explanation?.measures, id).toBeTruthy();
            expect(explanation?.formula.length, id).toBeGreaterThan(0);
        }
    });

    it('caps the bar at 100 % and colours it by the threshold', () => {
        const { getAllByRole } = drawPanel(
            fn('render', { metrics: { ...renderMetrics, cyclomatic: 10, params: 25 } })
        );
        const meters = getAllByRole('meter');

        // render: cyclomatic 10 / 12 = 0.83 → warn, paramCount 25 / 1 → error and full
        expect(meters[1]?.parentElement?.getAttribute('data-level')).toBe('warn');
        expect(meters[4]?.parentElement?.getAttribute('data-level')).toBe('error');
        expect(fillWidth(meters[4])).toBe('100%');
    });

    it('adds "(aggregate)" for the aggregate report of a class component', () => {
        const { getByRole } = drawPanel(
            component('/a.js#A', { label: 'A', kind: 'ClassComponent' })
        );

        expect(getByRole('heading').textContent).toBe('Code Quality A (aggregate)');
    });

    it('shows the hints of a component with their links', () => {
        const header = mini.components.get('/mini/src/components/Header.js#Header')?.unit;
        const { getByRole, getByText } = drawPanel(header);

        expect(getByText('device_hub')).toBeTruthy();
        const link = getByRole('link');
        expect(link.getAttribute('href')).toBe(
            'https://reactjs.org/docs/composition-vs-inheritance.html'
        );
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toBe('noopener noreferrer');
        expect(link.parentElement?.textContent).toBe(
            'Component composition is recommended over inheritance. (see https://reactjs.org/docs/composition-vs-inheritance.html)'
        );
    });

    it('updates when the selection changes', () => {
        const { getByRole, store } = drawPanel(renderFunction);

        act(() => store.set(selectUnitAtom, fn('componentDidMount', { metrics: renderMetrics })));

        expect(getByRole('heading').textContent).toBe('Code Quality componentDidMount');
    });
});
