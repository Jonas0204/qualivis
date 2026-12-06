import { afterEach, describe, expect, it, vi } from 'vitest';
import { createLayout, type LayoutOptions } from '../createLayout';
import { createForceLayout } from '../forceLayout';
import { workerNodes } from '../largeGraph';
import type { LayoutNode } from '../types';
import { createWorkerLayout } from '../workerLayout';

vi.mock('../forceLayout', () => ({ createForceLayout: vi.fn(() => ({ name: 'force' })) }));
vi.mock('../workerLayout', () => ({ createWorkerLayout: vi.fn(() => ({ name: 'worker' })) }));

const a: LayoutNode = { id: 'a', width: 20 };
const b: LayoutNode = { id: 'b', width: 20 };
const options: LayoutOptions = {
    nodes: [a, b],
    links: [{ source: a, target: b }],
    width: 800,
    height: 600,
    constraints: [{ left: 0, right: 1 }],
};

const manyNodes = (count: number): LayoutNode[] =>
    Array.from({ length: count }, (_, index) => ({ id: `n${index}`, width: 20 }));

describe('createLayout', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
        vi.clearAllMocks();
    });

    it('lays out a small graph on the main thread, with the options', () => {
        expect(createLayout(options)).toEqual({ name: 'force' });
        expect(createForceLayout).toHaveBeenLastCalledWith(options);
    });

    it('lays out a large graph in a web worker, with the same options', () => {
        vi.stubGlobal('Worker', class {});
        const large = { ...options, nodes: manyNodes(workerNodes) };

        expect(createLayout(large)).toEqual({ name: 'worker' });
        expect(createWorkerLayout).toHaveBeenLastCalledWith(large);

        createLayout({ ...options, nodes: manyNodes(workerNodes - 1) });
        expect(createWorkerLayout).toHaveBeenCalledTimes(1);
        expect(createForceLayout).toHaveBeenCalledTimes(1);
    });

    it('lays out a large graph on the main thread where there are no web workers', () => {
        vi.stubGlobal('Worker', undefined);

        createLayout({ ...options, nodes: manyNodes(workerNodes) });

        expect(createWorkerLayout).not.toHaveBeenCalled();
        expect(createForceLayout).toHaveBeenCalledTimes(1);
    });
});
