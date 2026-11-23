import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ViewGraph } from '../../../../state/selectViewGraph';
import { fakeLayout } from '../../../../test/fakeLayout';
import type { Shown } from '../../model/graphModel';
import { LayoutRun } from '../layoutRun';
import { LinkWriter } from '../linkWriter';
import { createStore } from '../store';

const shown: Shown = {
    viewGraph: { view: 'component' } as ViewGraph,
    removedIds: [],
    sizing: { sizeMetric: 'sloc.physical', nodeSizesBasedOnMetrics: true },
    model: {
        nodes: [{ id: 'a', width: 10, height: 10, warn: false, error: false, type: 'component' }],
        links: [],
        hasCluster: false,
        constraints: [],
    },
    restored: undefined,
};

const setup = ({ endOnStart = false } = {}) => {
    const layout = fakeLayout({ endOnStart });
    layout.createLayout('force', { ...shown.model, width: 100, height: 100 });
    const engine = layout.last();
    const calls: string[] = [];
    const running = createStore(false);
    running.subscribe(() => calls.push(running.get() ? 'running' : 'at rest'));
    const links = new LinkWriter();
    vi.spyOn(links, 'write').mockImplementation(() => calls.push('write'));
    vi.spyOn(links, 'writeHeads').mockImplementation(() => calls.push('heads'));
    const run: LayoutRun = new LayoutRun(shown, engine, {
        layer: () => null,
        links,
        sight: () => ({ x: 0, y: 0, width: 100, height: 100 }),
        running,
        ended: (ended, first) => {
            expect(ended).toBe(run);
            calls.push(first ? 'first end' : 'end');
        },
    });
    return { engine, run, calls };
};

const nextFrame = () => vi.advanceTimersToNextFrame();

describe('LayoutRun', () => {
    beforeEach(() => {
        vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame'] });
    });
    afterEach(() => {
        vi.useRealTimers();
    });

    it('writes once per frame of ticks, runs from the first tick to the end, again after dragging', () => {
        const { engine, run, calls } = setup();
        run.start();
        expect(calls).toEqual(['write']);
        expect(run.ended).toBe(false);

        engine.tick();
        engine.tick();
        nextFrame();
        engine.end();
        engine.tick();

        expect(calls.slice(1)).toEqual([
            'running',
            'write',
            'write',
            'first end',
            'at rest',
            'running',
        ]);
        expect(run.ended).toBe(true);

        engine.end();
        expect(calls.slice(7)).toEqual(['write', 'end', 'at rest']);
    });

    it('writes the end at once instead of in the frame of the last tick', () => {
        const { engine, run, calls } = setup();
        run.start();

        engine.tick();
        engine.end();
        nextFrame();

        expect(calls.slice(1)).toEqual(['running', 'write', 'first end', 'at rest']);
    });

    it('hears an end within start and stops the engine with its frames', () => {
        const { engine, run, calls } = setup({ endOnStart: true });

        run.start();
        // At rest all the time: it has not ticked.
        expect(calls).toEqual(['write', 'write', 'first end']);

        engine.tick();
        run.writeHeadsSoon();
        run.stop();
        nextFrame();
        engine.end();
        expect(engine.stopped).toBe(true);
        expect(calls.slice(3)).toEqual(['running']);
        expect(vi.getTimerCount()).toBe(0);
    });

    it('writes the arrow heads once in the next frame', () => {
        const { run, calls } = setup();
        run.start();

        run.writeHeadsSoon();
        run.writeHeadsSoon();
        nextFrame();

        expect(calls).toEqual(['write', 'heads']);
        expect(vi.getTimerCount()).toBe(0);
    });
});
