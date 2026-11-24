import { createStore } from 'jotai';
import { describe, expect, it } from 'vitest';
import {
    type AnalysisState,
    analysisAtom,
    analysisErrorAtom,
    analysisProgressAtom,
    analysisStatus,
    initialAnalysisState,
} from '../analysisAtoms';

describe('analysisAtom', () => {
    it('starts idle without progress, result or error', () => {
        const store = createStore();
        expect(store.get(analysisAtom)).toEqual({
            progress: undefined,
            result: undefined,
            error: undefined,
        });
        expect(store.get(analysisProgressAtom)).toBeUndefined();
        expect(analysisStatus(store.get(analysisAtom))).toBe('idle');
    });

    it('stores a new state and the derived progress follows', () => {
        const store = createStore();
        const running: AnalysisState = { ...initialAnalysisState, progress: 40 };

        store.set(analysisAtom, running);
        expect(store.get(analysisAtom)).toEqual(running);
        expect(store.get(analysisProgressAtom)).toBe(40);
        expect(analysisStatus(running)).toBe('running');

        store.set(analysisAtom, {
            ...running,
            progress: undefined,
            error: 'failed',
        });
        expect(store.get(analysisErrorAtom)).toBe('failed');
        expect(analysisStatus(store.get(analysisAtom))).toBe('error');
        expect(store.get(analysisProgressAtom)).toBeUndefined();
    });
});
