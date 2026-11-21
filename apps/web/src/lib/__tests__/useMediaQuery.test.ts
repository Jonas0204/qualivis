import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useMediaQuery } from '../useMediaQuery';

/** A matchMedia stand-in whose result the test switches. */
const fakeMatchMedia = (initial: boolean) => {
    let matches = initial;
    const listeners = new Set<() => void>();
    const list = {
        get matches() {
            return matches;
        },
        addEventListener: (type: string, listener: () => void) =>
            type === 'change' && listeners.add(listener),
        removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
    };
    const matchMedia = vi.fn(() => list);
    vi.stubGlobal('matchMedia', matchMedia);
    return {
        matchMedia,
        listeners,
        set: (value: boolean) => {
            matches = value;
            for (const listener of listeners) {
                listener();
            }
        },
    };
};

afterEach(() => {
    vi.unstubAllGlobals();
});

describe('useMediaQuery', () => {
    it('is false with the matchMedia stub of the test setup', () => {
        const { result } = renderHook(() => useMediaQuery('(max-width: 599px)'));

        expect(result.current).toBe(false);
    });

    it('follows the media query and unsubscribes on unmount', () => {
        const media = fakeMatchMedia(true);
        const { result, unmount } = renderHook(() => useMediaQuery('(max-width: 599px)'));

        expect(result.current).toBe(true);
        expect(media.matchMedia).toHaveBeenCalledWith('(max-width: 599px)');

        act(() => media.set(false));
        expect(result.current).toBe(false);

        unmount();
        expect(media.listeners.size).toBe(0);
    });

    it('subscribes anew for another query and drops the old subscription', () => {
        const media = fakeMatchMedia(false);
        const { rerender } = renderHook(({ query }) => useMediaQuery(query), {
            initialProps: { query: '(max-width: 599px)' },
        });

        rerender({ query: '(min-width: 1200px)' });
        expect(media.matchMedia).toHaveBeenLastCalledWith('(min-width: 1200px)');
        expect(media.listeners.size).toBe(1);
    });
});
