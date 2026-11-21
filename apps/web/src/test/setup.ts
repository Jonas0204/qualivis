import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Vitest runs without globals, so Testing Library cannot register its automatic cleanup.
afterEach(() => cleanup());

// jsdom has no ResizeObserver. Elements there have no size, so a stub that never reports is enough.
globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
};

// jsdom has no matchMedia. Without a viewport no media query matches, and none ever changes.
window.matchMedia ??= query => {
    const list = {
        media: query,
        matches: false,
        onchange: null,
        addEventListener() {},
        removeEventListener() {},
        addListener() {},
        removeListener() {},
        dispatchEvent: () => false,
    };
    return list as MediaQueryList;
};
