import { recordDuration, timed } from '../../../lib/perfStats';
import type { LayoutEngine } from '../layout/types';

export type SessionCallbacks = {
    /** Once per animation frame after ticks: write the positions. */
    frame: () => void;
    /** At every end, also after dragging, at once instead of in the next frame. */
    end: () => void;
    /** True from the first tick (also after dragging) to the end. */
    running: (running: boolean) => void;
};

/**
 * Drives one layout engine: bundles its ticks into one write per animation frame, so that a
 * layout frame renders nothing (P08-S09), and records the times for qualivis.info().
 */
export class LayoutSession {
    readonly engine: LayoutEngine;
    private readonly callbacks: SessionCallbacks;
    private frameId: number | undefined;
    private isRunning = false;
    private lastFrameAt: number | undefined;
    private startedAt = 0;
    private firstEnd = true;
    private unsubscribe: (() => void) | undefined;

    constructor(engine: LayoutEngine, callbacks: SessionCallbacks) {
        this.engine = engine;
        this.callbacks = callbacks;
    }

    /** Listens to the engine and starts it; an engine may come to rest within `start`. */
    start(): void {
        const offTick = this.engine.onTick(() => this.tick());
        const offEnd = this.engine.onEnd(() => this.end());
        this.unsubscribe = () => {
            offTick();
            offEnd();
        };
        this.startedAt = performance.now();
        this.engine.start();
    }

    stop(): void {
        this.unsubscribe?.();
        this.unsubscribe = undefined;
        this.engine.stop();
        this.cancelFrame();
    }

    /** Ends the running animation where the nodes are (LayoutEngine.halt). */
    halt(): void {
        this.engine.halt();
    }

    private tick(): void {
        if (!this.isRunning) {
            this.isRunning = true;
            this.callbacks.running(true);
        }
        this.frameId ??= requestAnimationFrame(now => {
            this.frameId = undefined;
            if (this.lastFrameAt !== undefined) {
                recordDuration('layout.frameGap', now - this.lastFrameAt);
            }
            this.lastFrameAt = now;
            timed('layout.frameWrite', this.callbacks.frame);
        });
    }

    private end(): void {
        this.isRunning = false;
        this.lastFrameAt = undefined;
        // The final positions at once, not in the next frame: what reacts to the end (zoom to
        // fit, the labels) measures the drawn graph.
        this.cancelFrame();
        if (this.firstEnd) {
            this.firstEnd = false;
            recordDuration('layout.startToEnd', performance.now() - this.startedAt);
        }
        this.callbacks.end();
        this.callbacks.running(false);
    }

    private cancelFrame(): void {
        if (this.frameId !== undefined) {
            cancelAnimationFrame(this.frameId);
            this.frameId = undefined;
        }
    }
}
