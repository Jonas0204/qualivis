import { type AnalysisResult, analyzeProject } from '@qualivis/core';
import { createStore } from 'jotai';
import { beforeAll, describe, expect, it } from 'vitest';
import { doneAnalysis } from '../../test/doneAnalysis';
import { loadFixture } from '../../test/fixtures';
import { fn, metrics } from '../../test/units';
import { analysisAtom } from '../analysisAtoms';
import { componentIdAtom } from '../componentIdAtom';
import {
    deselectAtom,
    resetSelectionAtom,
    selectedIconsAtom,
    selectedIdsAtom,
    selectedMetricRowsAtom,
    selectedUnitAtom,
    selectedUnitsAtom,
    selectUnitAtom,
} from '../selectionAtoms';

let mini: AnalysisResult;

beforeAll(() => {
    mini = analyzeProject(loadFixture('mini'));
});

const storeWithMini = () => {
    const store = createStore();
    store.set(analysisAtom, doneAnalysis(mini));
    return store;
};

const unitOf = (id: string) => {
    const unit = mini.components.get(id)?.unit;
    if (!unit) {
        throw new Error(`no component ${id}`);
    }
    return unit;
};

const header = '/mini/src/components/Header.js#Header';
const todoList = '/mini/src/components/TodoList.jsx#TodoList';

describe('selectionAtoms', () => {
    it('starts without a selection', () => {
        const store = createStore();
        expect(store.get(selectedUnitsAtom)).toEqual([]);
        expect(store.get(selectedUnitAtom)).toBeUndefined();
        expect(store.get(selectedMetricRowsAtom)).toEqual([]);
        expect(store.get(selectedIconsAtom)).toEqual([]);
    });

    it('selects the unit of the result itself, no copy', () => {
        const store = storeWithMini();

        store.set(selectUnitAtom, unitOf(header));

        expect(store.get(selectedUnitAtom)).toBe(unitOf(header));
        expect(store.get(selectedIdsAtom)).toEqual(new Set([header]));
        expect(store.get(selectedIconsAtom).map(icon => icon.icon)).toContain('device_hub');
    });

    it('keeps the selection when the selected unit is clicked again', () => {
        const store = storeWithMini();
        store.set(selectUnitAtom, unitOf(header));
        const selection = store.get(selectedUnitsAtom);

        store.set(selectUnitAtom, unitOf(header));

        expect(store.get(selectedUnitsAtom)).toBe(selection);
    });

    it('selects all components of the file in a component view without a selection of its own', () => {
        const store = storeWithMini();
        store.set(selectUnitAtom, unitOf(header));

        store.set(componentIdAtom, todoList);

        expect([...store.get(selectedIdsAtom)]).toEqual([
            todoList,
            '/mini/src/components/TodoList.jsx#ConnectedTodoList',
        ]);

        // A click in the component view selects only the clicked unit, also for the same file.
        store.set(selectUnitAtom, unitOf(todoList));
        expect([...store.get(selectedIdsAtom)]).toEqual([todoList]);

        // Back in the app view the last selection stays.
        store.set(componentIdAtom, undefined);
        expect([...store.get(selectedIdsAtom)]).toEqual([todoList]);
    });

    it('shows the metrics of the selected unit', () => {
        const store = createStore();

        store.set(selectUnitAtom, fn('render', { metrics: metrics({ loc: 34 }) }));

        const rows = store.get(selectedMetricRowsAtom);
        expect(rows.find(({ id }) => id === 'loc')?.value).toBe(34);
    });

    it('clears the selection, also in a component view', () => {
        const store = storeWithMini();
        store.set(componentIdAtom, todoList);

        store.set(deselectAtom);
        expect(store.get(selectedUnitsAtom)).toEqual([]);

        // A new analysis starts again with the file of the component view.
        store.set(resetSelectionAtom);
        expect(store.get(selectedUnitsAtom)).toHaveLength(2);
    });
});
