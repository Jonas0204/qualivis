import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fakeLayout } from '../../../../test/fakeLayout';
import { LayoutSession } from '../layoutSession';

const setup = () => {
    const layout = fakeLayout();
    layout.createLayout('force', {
        nodes: [{ id: 'a', width: 10 }],
        links: [],
        constraints: [],
        width: 100,
        height: 100,
    });
    const engine = layout.last();
    const calls: string[] = [];
    const session = new LayoutSession(engine, {
        frame: () => calls.push('frame'),
        end: () => calls.push('end'),
        running: running => calls.push(running ? 'running' : 'at rest'),
    });
    return { engine, session, calls };
};

const nextFrame = () => vi.advanceTimersToNextFrame();

describe('LayoutSession', () => {
    beforeEach(() => {
        vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame'] });
    });
    afterEach(() => {
        vi.useRealTimers();
    });

    it('writes once per frame of ticks, runs from the first tick to the end, again after dragging', () => {
        const { engine, session, calls } = setup();
        session.start();

        engine.tick();
        engine.tick();
        nextFrame();
        engine.end();
        engine.tick();

        expect(calls).toEqual(['running', 'frame', 'end', 'at rest', 'running']);
    });

    it('writes the end at once instead of in the frame of the last tick', () => {
        const { engine, session, calls } = setup();
        session.start();

        engine.tick();
        engine.end();
        nextFrame();

        expect(calls).toEqual(['running', 'end', 'at rest']);
    });

    it('hears an end within start, halts the engine and stops it with its frame', () => {
        const { engine, session, calls } = setup();
        const start = engine.start;
        engine.start = () => {
            start();
            engine.end();
        };

        session.start();
        expect(calls).toEqual(['end', 'at rest']);

        session.halt();
        expect(engine.halts).toBe(1);

        engine.tick();
        session.stop();
        nextFrame();
        engine.end();
        expect(engine.stopped).toBe(true);
        expect(calls).toEqual(['end', 'at rest', 'end', 'at rest', 'running']);
        expect(vi.getTimerCount()).toBe(0);
    });
});
