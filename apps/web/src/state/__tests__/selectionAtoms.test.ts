import { type AnalysisResult, analyzeProject, type VisualNode } from '@qualivis/core';
import { createStore } from 'jotai';
import { beforeAll, describe, expect, it } from 'vitest';
import { doneAnalysis } from '../../test/doneAnalysis';
import { loadFixture } from '../../test/fixtures';
import { analysisAtom } from '../analysisAtoms';
import {
    deselectAtom,
    selectedMetricRowsAtom,
    selectedNodeAtom,
    selectFileAtom,
    selectionAtom,
    selectNodeAtom,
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

describe('selectionAtom', () => {
    it('starts without a selection', () => {
        expect(createStore().get(selectionAtom)).toBeNull();
    });

    it('selects a graph node with the fields of the legacy selectNode', () => {
        const store = storeWithMini();
        const icons = [
            { icon: 'warning', class: 'warn' as const, description: { text: 'Too long' } },
        ];
        const node: VisualNode = {
            id: '/mini/src/App.js#App',
            label: 'App',
            type: 'component',
            report: { aggregate: {} },
            icons,
            width: 62,
            height: 62,
            warn: true,
            error: false,
            x: 10,
            y: 20,
        };

        store.set(selectNodeAtom, node);

        const selected = {
            id: '/mini/src/App.js#App',
            label: 'App',
            type: 'component',
            report: { aggregate: {} },
            icons,
        };
        expect(store.get(selectionAtom)).toEqual([selected]);
    });

    it('keeps the selection when the selected node is clicked again', () => {
        const store = storeWithMini();
        const node = { id: 'a', report: { aggregate: {} }, icons: [] };
        store.set(selectNodeAtom, node);
        const selection = store.get(selectionAtom);

        store.set(selectNodeAtom, { ...node });
        expect(store.get(selectionAtom)).toBe(selection);

        // The same node with another report.
        store.set(selectNodeAtom, { ...node, report: { aggregate: {} } });
        expect(store.get(selectionAtom)).not.toBe(selection);
    });

    it('reduces the components of a file to the one that is clicked', () => {
        const store = storeWithMini();
        const node = { id: 'a' };
        store.set(selectionAtom, [node, { id: 'b' }]);

        store.set(selectNodeAtom, node);

        expect(store.get(selectionAtom)).toEqual([node]);
    });

    it('selects the components of a file with icons', () => {
        const store = storeWithMini();

        store.set(selectFileAtom, '/mini/src/components/Header.js');

        const selection = store.get(selectionAtom);
        expect(selection?.map(each => each.id)).toEqual(['/mini/src/components/Header.js#Header']);
        expect(selection?.[0]?.icons?.map(icon => icon.icon)).toContain('device_hub');
    });

    it('shows the first selected node and its metrics', () => {
        const store = createStore();
        expect(store.get(selectedNodeAtom)).toBeUndefined();
        expect(store.get(selectedMetricRowsAtom)).toEqual([]);

        const report = {
            cyclomatic: 3,
            paramCount: 0,
            sloc: { physical: 34 },
            halstead: { difficulty: 34, bugs: 0.4 },
        };
        store.set(selectionAtom, [{ id: 'a', type: 'innerFunction', report }, { id: 'b' }]);

        expect(store.get(selectedNodeAtom)?.id).toBe('a');
        const rows = store.get(selectedMetricRowsAtom);
        expect(rows.find(({ id }) => id === 'sloc.physical')?.value).toBe(34);
    });

    it('clears the selection to null', () => {
        const store = storeWithMini();
        store.set(selectFileAtom, '/mini/src/components/Header.js');

        store.set(deselectAtom);

        expect(store.get(selectionAtom)).toBeNull();
    });
});
