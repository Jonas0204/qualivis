import type { VisualLink } from '@qualivis/core';
import { timed } from '../../../lib/perfStats';
import { runsInWorker } from '../layout/largeGraph';
import type { LayoutEngine } from '../layout/types';
import type { Shown } from '../model/graphModel';
import { isRestoredAtRest, type SavedViews, saveView } from '../savedViews';
import type { Camera } from './camera';
import { Fading } from './fade';
import type { LabelScheduler } from './labels';
import { LayoutSession } from './layoutSession';
import type { LinkWriter } from './linkWriter';
import type { NodeDrag } from './nodeDrag';
import { writeNodeFade, writeNodePositions } from './nodeWriters';
import { checkNodeGroups } from './sceneIndex';
import type { WritableStore } from './store';
import { type Bounds, drawnArea, type Viewport } from './zoomMath';

/** What a run uses of its scene. */
export type RunContext = {
    /** The layer of the node groups, while it is drawn. */
    layer: () => SVGGElement | null;
    viewport: () => Viewport;
    /** Setting "auto zoom". */
    autoZoom: () => boolean;
    camera: Camera;
    links: LinkWriter;
    labels: LabelScheduler;
    drag: NodeDrag;
    views: SavedViews;
    running: WritableStore<boolean>;
};

/**
 * One layout run of a shown graph, from `start` to `stop`: the engine, the fading and whether it
 * has fitted the graph in. A new graph or another engine is a new run.
 */
export class LayoutRun {
    readonly shown: Shown;
    readonly session: LayoutSession;
    readonly fading: Fading<VisualLink>;
    private readonly context: RunContext;
    private fitted = false;
    private ended = false;
    private linkFrame: number | undefined;
    private stopped = false;

    constructor(shown: Shown, engine: LayoutEngine, context: RunContext) {
        this.shown = shown;
        this.context = context;
        const { nodes, links } = shown.model;
        this.fading = new Fading(links, fade => {
            const layer = context.layer();
            if (layer) {
                timed('fade.nodes', () => writeNodeFade(layer, nodes, fade));
            }
            timed('fade.links', () => context.links.setFade(fade?.opaqueLinks));
        });
        this.session = new LayoutSession(engine, {
            frame: () => this.write(this.area()),
            end: () => this.end(),
            running: running => context.running.set(running),
        });
    }

    /** Draws every node at its start position and starts the engine. */
    start(): void {
        this.write();
        this.session.start();
    }

    /** Writes nothing: React may already have replaced the drawn nodes (sceneIndex). */
    stop(): void {
        if (this.stopped) {
            return;
        }
        this.stopped = true;
        const { session, shown, ended, context } = this;
        context.drag.cancel();
        session.stop();
        this.cancelLinkFrame();
        context.labels.cancel();
        saveView(context.views, shown.viewGraph.graph, shown.model.nodes, {
            running: !ended,
            transform: context.camera.transform,
            zoomStyle: context.camera.style,
            ...shown.sizing,
        });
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

    private cancelLinkFrame(): void {
        if (this.linkFrame !== undefined) {
            cancelAnimationFrame(this.linkFrame);
            this.linkFrame = undefined;
        }
    }

    private write(area?: Bounds): void {
        const layer = this.context.layer();
        const { nodes } = this.shown.model;
        if (layer) {
            checkNodeGroups(layer, nodes);
            writeNodePositions(layer, nodes, area);
        }
        this.context.links.write(area);
    }

    /** G17, G18: fit once per run, unless a view restored at rest keeps its zoom. */
    private end(): void {
        const { context } = this;
        this.write();
        this.ended = true;
        if (!this.fitted) {
            this.fitted = true;
            if (context.autoZoom() && !isRestoredAtRest(this.shown.restored)) {
                context.camera.zoomToFit();
            }
        }
        context.labels.schedule();
    }

    /** While a large graph is laid out, only what is in sight is drawn (P08-S09). */
    private area(): Bounds | undefined {
        const { nodes } = this.shown.model;
        return this.context.running.get() && runsInWorker(nodes)
            ? drawnArea(this.context.camera.transform, this.context.viewport())
            : undefined;
    }
}
