import type { VisualLink } from '@qualivis/core';
import type { Rect } from '../../../lib/isColliding';
import { recordDuration, timed } from '../../../lib/perfStats';
import { runsInWorker } from '../layout/largeGraph';
import type { LayoutEngine } from '../layout/types';
import type { Shown } from '../model/graphModel';
import { Fading } from './fade';
import type { LinkWriter } from './linkWriter';
import { writeNodeFade, writeNodePositions } from './nodeWriters';
import { checkNodeGroups } from './sceneIndex';
import type { WritableStore } from './store';

/** What a run uses of its scene. */
export type RunContext = {
    /** The layer of the node groups, while it is drawn. */
    layer: () => SVGGElement | null;
    links: LinkWriter;
    /** What is in sight, in graph coordinates. */
    sight: () => Rect;
    /** True from the first tick (also after dragging) to the end. */
    running: WritableStore<boolean>;
    /** After every end, also after dragging, when the final positions are drawn. */
    ended: (run: LayoutRun, first: boolean) => void;
};

/**
 * One layout run of a shown graph, from `start` to `stop`: the engine and the fading. A new graph
 * or another engine is a new run. It bundles the ticks of the engine into one write per animation
 * frame, so that a layout frame renders nothing (P08-S09), and records the times for
 * qualivis.info().
 */
export class LayoutRun {
    readonly shown: Shown;
    readonly engine: LayoutEngine;
    readonly fading: Fading<VisualLink>;
    private readonly context: RunContext;
    private hasEnded = false;
    private frame: number | undefined;
    private linkFrame: number | undefined;
    private startedAt = 0;
    private lastFrameAt: number | undefined;
    private unsubscribe: (() => void) | undefined;

    constructor(shown: Shown, engine: LayoutEngine, context: RunContext) {
        this.shown = shown;
        this.engine = engine;
        this.context = context;
        const { nodes, links } = shown.model;
        this.fading = new Fading(links, fade => {
            const layer = context.layer();
            if (layer) {
                timed('fade.nodes', () => writeNodeFade(layer, nodes, fade));
            }
            timed('fade.links', () => context.links.setFade(fade?.opaqueLinks));
        });
    }

    /** The layout has come to rest at least once; a later drag does not change that. */
    get ended(): boolean {
        return this.hasEnded;
    }

    /**
     * Draws every node at its start position, then listens to the engine and starts it; an engine
     * may come to rest within `start`.
     */
    start(): void {
        const { engine } = this;
        this.write();
        const offTick = engine.onTick(() => this.tick());
        const offEnd = engine.onEnd(() => this.end());
        this.unsubscribe = () => {
            offTick();
            offEnd();
        };
        this.startedAt = performance.now();
        engine.start();
    }

    /** Writes nothing: React may already have replaced the drawn nodes (sceneIndex). */
    stop(): void {
        this.unsubscribe?.();
        this.engine.stop();
        this.cancelFrame();
        if (this.linkFrame !== undefined) {
            cancelAnimationFrame(this.linkFrame);
            this.linkFrame = undefined;
        }
    }

    /**
     * The links again in the next frame, e.g. with arrow heads for a new line width: a pinch or a
     * zoom to fit changes it with every move, and each write covers all links.
     */
    writeLinksSoon(): void {
        this.linkFrame ??= requestAnimationFrame(() => {
            this.linkFrame = undefined;
            this.context.links.write(this.area());
        });
    }

    private tick(): void {
        this.context.running.set(true);
        this.frame ??= requestAnimationFrame(now => {
            this.frame = undefined;
            if (this.lastFrameAt !== undefined) {
                recordDuration('layout.frameGap', now - this.lastFrameAt);
            }
            this.lastFrameAt = now;
            timed('layout.frameWrite', () => this.write(this.area()));
        });
    }

    private end(): void {
        const first = !this.hasEnded;
        this.hasEnded = true;
        this.lastFrameAt = undefined;
        // The final positions at once, not in the next frame: what reacts to the end (zoom to
        // fit, the labels) measures the drawn graph.
        this.cancelFrame();
        if (first) {
            recordDuration('layout.startToEnd', performance.now() - this.startedAt);
        }
        this.write();
        this.context.ended(this, first);
        this.context.running.set(false);
    }

    private write(area?: Rect): void {
        const layer = this.context.layer();
        const { nodes } = this.shown.model;
        if (layer) {
            checkNodeGroups(layer, nodes);
            writeNodePositions(layer, nodes, area);
        }
        this.context.links.write(area);
    }

    /** While a large graph is laid out, only what is in sight is drawn (P08-S09). */
    private area(): Rect | undefined {
        const { running, sight } = this.context;
        return running.get() && runsInWorker(this.shown.model.nodes) ? sight() : undefined;
    }

    private cancelFrame(): void {
        if (this.frame !== undefined) {
            cancelAnimationFrame(this.frame);
            this.frame = undefined;
        }
    }
}
