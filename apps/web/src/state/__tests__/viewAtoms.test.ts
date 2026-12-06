import { analyzeProject } from '@qualivis/core';
import { loadFixture } from '@qualivis/core/testing';
import { createStore } from 'jotai';
import { describe, expect, it } from 'vitest';
import { doneAnalysis } from '../../test/doneAnalysis';
import { analysisAtom } from '../analysisAtoms';
import { componentIdAtom } from '../componentIdAtom';
import { selectedUnitsAtom, selectUnitAtom } from '../selectionAtoms';
import { fullScreenAtom, viewGraphAtom, viewModeAtom } from '../viewAtoms';

describe('viewAtoms', () => {
    it('starts on the upload view with no component selected and not in full screen', () => {
        const store = createStore();
        expect(store.get(viewModeAtom)).toBe('upload');
        expect(store.get(componentIdAtom)).toBeUndefined();
        expect(store.get(fullScreenAtom)).toBe(false);
    });

    it('stores the view mode and component id', () => {
        const store = createStore();
        store.set(viewModeAtom, 'graph');
        store.set(componentIdAtom, 'src/App.js');
        expect(store.get(viewModeAtom)).toBe('graph');
        expect(store.get(componentIdAtom)).toBe('src/App.js');
    });
});

describe('the selection of a component view', () => {
    const app = '/mini/src/App.js#App';
    const result = analyzeProject(loadFixture('mini'));

    const storeWithResult = () => {
        const store = createStore();
        store.set(analysisAtom, doneAnalysis(result));
        return store;
    };
    const selectedIds = (store: ReturnType<typeof createStore>) =>
        store.get(selectedUnitsAtom).map(({ id }) => id);
    const unit = (id: string) => {
        const found = [...result.components.values()]
            .flatMap(component => [component.unit, ...(component.graph?.nodes ?? [])])
            .find(each => each.label === id || each.id === id);
        if (!found) {
            throw new Error(`no unit ${id}`);
        }
        return found;
    };

    it('is the file of the component, set together with the view', () => {
        const store = storeWithResult();
        const seen: unknown[] = [];
        store.sub(viewGraphAtom, () => seen.push(selectedIds(store)));

        store.set(componentIdAtom, app);

        expect(seen).toEqual([[app]]);
    });

    it('is the file of the component when the result comes later', () => {
        const store = createStore();
        store.set(componentIdAtom, app);
        expect(selectedIds(store)).toEqual([]);

        store.set(analysisAtom, doneAnalysis(result));

        expect(selectedIds(store)).toEqual([app]);
    });

    it('stays when the view is left or set again', () => {
        const store = storeWithResult();
        store.set(componentIdAtom, app);
        store.set(selectUnitAtom, unit('render'));

        store.set(componentIdAtom, app);
        expect(selectedIds(store)).toEqual(['render']);

        store.set(componentIdAtom, undefined);
        expect(selectedIds(store)).toEqual(['render']);
    });

    it('stays for an unknown component, which shows the app view', () => {
        const store = storeWithResult();
        store.set(selectUnitAtom, unit('/mini/src/components/Footer.js#Footer'));

        store.set(componentIdAtom, '/mini/src/Nope.js#Nope');

        expect(selectedIds(store)).toEqual(['/mini/src/components/Footer.js#Footer']);
    });
});

describe('viewGraphAtom', () => {
    it('has no graph without an analysis result', () => {
        expect(createStore().get(viewGraphAtom)).toBeUndefined();
    });

    it('follows the analysis result and the component id', () => {
        const store = createStore();
        const result = analyzeProject(loadFixture('mini'));
        store.set(analysisAtom, doneAnalysis(result));

        const appGraph = store.get(viewGraphAtom);
        expect(appGraph?.view).toBe('app');
        expect(appGraph?.graph.nodes).toHaveLength(8);

        store.set(componentIdAtom, '/mini/src/App.js#App');
        const componentGraph = store.get(viewGraphAtom);
        expect(componentGraph?.view).toBe('component');
        expect(componentGraph?.graph.nodes.map(node => node.id)).toEqual(
            result.components.get('/mini/src/App.js#App')?.graph?.nodes.map(node => node.id)
        );
    });

    it('stays the same object when the analysis state changes but not its result', () => {
        const store = createStore();
        const result = analyzeProject(loadFixture('mini'));
        store.set(analysisAtom, doneAnalysis(result));
        const before = store.get(viewGraphAtom);

        store.set(analysisAtom, state => ({ ...state, progress: 100 }));

        expect(store.get(viewGraphAtom)).toBe(before);
    });
});
