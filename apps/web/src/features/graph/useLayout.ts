import { type DependencyList, useCallback, useEffect, useRef, useState } from 'react';
import { countEvent, recordDuration, timed } from '../../lib/perfStats';
import type { LayoutEngine } from './layout/types';

type LayoutState = {
    /**
     * Grows when React has to render: at most once per animation frame while the engine ticks,
     * when `onFrame` could not move the drawn graph (e.g. its nodes are not drawn yet), and at
     * every end.
     */
    version: number;
    /** Counts the engines started: a new value means the layout restarted. */
    run: number;
    /** True once the current engine has come to rest. */
    ended: boolean;
    /** Counts the ends the engines reported, also those after dragging. */
    ends: number;
    /** True while the engine ticks: from its first tick (also after dragging) to its end. */
    running: boolean;
};

export type Layout = LayoutState & {
    /** The running engine (for dragging); undefined without one. */
    getEngine: () => LayoutEngine | undefined;
    /** Ends the running animation where the nodes are (LayoutEngine.halt). */
    halt: () => void;
};

/**
 * Moves the drawn graph to the new positions without React (GraphCanvas `move`); false when React
 * has to render first, e.g. before the graph is drawn. `running` is false for the positions at the
 * end of the layout.
 */
export type FrameHandler = (frame: { running: boolean }) => boolean;

/**
 * Runs the engine that `createEngine` builds and builds a new one when `deps` change. The engine
 * stops on cleanup, so React's StrictMode double effect never leaves two simulations running.
 * After ticks it calls `onFrame` once per animation frame and renders only if that returns false;
 * at the end it calls it at once.
 */
export const useLayout = (
    createEngine: () => LayoutEngine | undefined,
    deps: DependencyList,
    onFrame?: FrameHandler
): Layout => {
    const [state, setState] = useState<LayoutState>({
        version: 0,
        run: 0,
        ended: false,
        ends: 0,
        running: false,
    });
    const engineRef = useRef<LayoutEngine>(undefined);
    const onFrameRef = useRef(onFrame);

    useEffect(() => {
        onFrameRef.current = onFrame;
    }, [onFrame]);

    // The caller names the deps, as with useEffect itself.
    useEffect(() => {
        const engine = createEngine();
        if (!engine) {
            return;
        }

        let frame: number | undefined;
        let running = false;
        // For qualivis.info(): time from the start to the first end, and between frames.
        const startedAt = performance.now();
        let firstEnd = true;
        let lastFrameAt: number | undefined;
        const offTick = engine.onTick(() => {
            if (!running) {
                running = true;
                setState(current => ({ ...current, running: true }));
            }
            frame ??= requestAnimationFrame(now => {
                frame = undefined;
                if (lastFrameAt !== undefined) {
                    recordDuration('layout.frameGap', now - lastFrameAt);
                }
                lastFrameAt = now;
                const drawn = timed(
                    'layout.frameWrite',
                    () => onFrameRef.current?.({ running: true }) ?? false
                );
                if (!drawn) {
                    countEvent('layout.frameRender');
                    setState(current => ({ ...current, version: current.version + 1 }));
                }
            });
        });
        const offEnd = engine.onEnd(() => {
            running = false;
            lastFrameAt = undefined;
            // The final positions at once, not in the next frame: what reacts to the end (zoom to
            // fit, the labels) measures the drawn graph. React renders them below if that fails.
            if (frame !== undefined) {
                cancelAnimationFrame(frame);
                frame = undefined;
            }
            onFrameRef.current?.({ running: false });
            if (firstEnd) {
                firstEnd = false;
                recordDuration('layout.startToEnd', performance.now() - startedAt);
            }
            setState(current => ({
                ...current,
                version: current.version + 1,
                ended: true,
                ends: current.ends + 1,
                running: false,
            }));
        });

        setState(current => ({ ...current, run: current.run + 1, ended: false, running: false }));
        engineRef.current = engine;
        engine.start();

        return () => {
            offTick();
            offEnd();
            engine.stop();
            engineRef.current = undefined;
            if (frame !== undefined) {
                cancelAnimationFrame(frame);
            }
        };
    }, deps);

    const getEngine = useCallback(() => engineRef.current, []);
    const halt = useCallback(() => engineRef.current?.halt(), []);

    return { ...state, getEngine, halt };
};
