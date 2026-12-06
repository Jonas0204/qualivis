import { createStore } from 'jotai';
import { describe, expect, it } from 'vitest';
import { componentIdAtom } from '../componentIdAtom';

describe('componentIdAtom', () => {
    it('reads ?id= of the URL', () => {
        window.history.replaceState(null, '', '/app/?id=%2Fsrc%2FApp.js%23App');

        expect(createStore().get(componentIdAtom)).toBe('/src/App.js#App');
    });

    it('adds a history entry for another component and keeps the path', () => {
        window.history.replaceState(null, '', '/app/');
        const store = createStore();
        const length = window.history.length;

        store.set(componentIdAtom, '/src/App.js#App');
        expect(window.location.pathname).toBe('/app/');
        expect(new URLSearchParams(window.location.search).get('id')).toBe('/src/App.js#App');
        expect(window.location.hash).toBe('');

        store.set(componentIdAtom, '/src/App.js#App');
        expect(window.history.length).toBe(length + 1);

        store.set(componentIdAtom, undefined);
        expect(window.location.search).toBe('');
        expect(store.get(componentIdAtom)).toBeUndefined();
    });

    it('follows the back and forward buttons while it is mounted', () => {
        const store = createStore();
        const seen: (string | undefined)[] = [];
        const unsubscribe = store.sub(componentIdAtom, () => seen.push(store.get(componentIdAtom)));

        window.history.replaceState(null, '', '/?id=a');
        window.dispatchEvent(new PopStateEvent('popstate'));

        expect(seen).toEqual(['a']);
        unsubscribe();
    });

    it('writes the URL after back and forward while it was not mounted', () => {
        const store = createStore();
        store.set(componentIdAtom, 'a');
        store.set(componentIdAtom, undefined);
        expect(store.get(componentIdAtom)).toBeUndefined();
        // Back to ?id=a while nothing reads the atom: no popstate listener.
        window.history.replaceState(null, '', '/?id=a');

        store.set(componentIdAtom, undefined);

        expect(window.location.search).toBe('');
    });
});
