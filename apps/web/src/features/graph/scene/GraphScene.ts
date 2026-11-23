import { defaultSettings, type Settings } from '@qualivis/core';
import type { SelectableNode } from '../../../state/selection';
import type { LayoutFactory, LayoutKey } from '../layout/createLayout';
import type { Shown } from '../model/graphModel';
import {
    isRestoredAtRest,
    layoutRestore,
    restoredZoomStyle,
    type SavedViews,
    saveView,
} from '../savedViews';
import { browserMeasure, Camera, type CameraMeasure } from './camera';
import { bindBackgroundEvents, bindNodeEvents, type InteractionHandlers } from './interaction';
import { type DrawnNodes, type LabelMeasure, LabelScheduler } from './labels';
import { LayoutRun, type RunContext } from './layoutRun';
import { LinkWriter } from './linkWriter';
import { NodeDrag } from './nodeDrag';
import { writeNodeFade } from './nodeWriters';
import { checkNodeGroups } from './sceneIndex';
import { createStore, type Store } from './store';
import { drawnArea, type Viewport } from './zoomMath';

export type SceneOptions = Pick<
    Required<Settings>,
    'fade' | 'highlightIndirectNodes' | 'autoZoom' | 'hideOverlappingLabels' | 'text'
>;

/** What the graph does to the app state; the setters of atoms and of the model. */
type SceneActions = {
    /** G1, G4. */
    selectNode: (node: SelectableNode) => void;
    /** G7. */
    deselect: () => void;
    /** G3. */
    openComponent: (componentId: string) => void;
    /** G5. */
    removeNode: (nodeId: string) => void;
};

/**
 * What a scene is made with; fixed for its life, later values are not read. The actions must
 * therefore not close over values of a render: setters of atoms and of the model only.
 */
export type SceneEnv = {
    createLayout: LayoutFactory;
    /** Tests pass fixed measurements, since jsdom has no layout. */
    measure?: CameraMeasure;
    measureLabel?: LabelMeasure;
    views: SavedViews;
    actions: SceneActions;
};

export type RunInput = { shown: Shown; method: LayoutKey };

/**
 * Everything of the graph that is not React (ADR-021): camera, layout run, the writers of
 * positions, links and fading, label collision, dragging and the events of the nodes. React draws
 * which nodes there are and how they look; the scene writes where they are and how visible.
 */
export class GraphScene {
    readonly running = createStore(false);
    readonly percent: Store<number>;
    readonly hiddenLabels: Store<ReadonlySet<string>>;

    private readonly env: SceneEnv;
    private readonly measure: CameraMeasure;
    private readonly camera: Camera;
    private readonly links = new LinkWriter();
    private readonly labels: LabelScheduler;
    private readonly drag: NodeDrag;
    private readonly runContext: RunContext;
    private options: SceneOptions = defaultSettings;
    private svg: SVGSVGElement | null = null;
    private layer: SVGGElement | null = null;
    private viewport: Viewport = { width: 0, height: 0 };
    private run: LayoutRun | undefined;
    private previousShown: Shown | undefined;

    /** Without side effects: React may build a scene and drop it (StrictMode). */
    constructor(env: SceneEnv) {
        this.env = env;
        this.measure = env.measure ?? browserMeasure;
        this.camera = new Camera(this.measure, {
            // G18: measure the labels again when the zoom level changes (legacy lastZoomValue);
            // panning moves all labels alike.
            onZoom: () => this.labels.schedule(),
            onLinkWidth: width => {
                this.links.setStrokeWidth(width);
                this.run?.writeLinksSoon();
            },
        });
        this.percent = this.camera.percent;
        this.labels = new LabelScheduler(() => this.drawn(), env.measureLabel);
        this.hiddenLabels = this.labels.hidden;
        this.drag = new NodeDrag({
            engine: () => this.run?.engine,
            transform: () => this.camera.transform,
            dragging: dragging => this.run?.fading.setDragging(dragging),
        });
        this.runContext = {
            layer: () => this.layer,
            links: this.links,
            sight: () => drawnArea(this.camera.transform, this.viewport),
            running: this.running,
            ended: (run, first) => this.runEnded(run, first),
        };
    }

    /** The SVG: pan and zoom, clicks on the background, its size. */
    readonly bindSvg = (svg: SVGSVGElement | null) => {
        if (!svg) {
            return;
        }
        this.svg = svg;
        const unbindCamera = this.camera.bindSvg(svg);
        const unbindBackground = bindBackgroundEvents(svg, this.interaction);
        // The size for the area drawn while a large graph is laid out; a resize does not
        // restart the layout, as in the legacy app.
        const observer = new ResizeObserver(() => {
            this.viewport = this.measure.viewport(svg);
        });
        observer.observe(svg);
        return () => {
            observer.disconnect();
            unbindBackground();
            unbindCamera();
            if (this.svg === svg) {
                this.svg = null;
            }
        };
    };

    readonly bindZoomGroup = (group: SVGGElement | null) => {
        if (!group) {
            return;
        }
        this.camera.bindGroup(group);
        return () => this.camera.bindGroup(null);
    };

    readonly bindLinks = (layer: SVGGElement | null) => {
        if (!layer) {
            return;
        }
        this.links.bind(layer);
        return () => this.links.bind(null);
    };

    readonly bindNodes = (layer: SVGGElement | null) => {
        if (!layer) {
            return;
        }
        this.layer = layer;
        const unbind = bindNodeEvents(layer, this.interaction);
        return () => {
            unbind();
            if (this.layer === layer) {
                this.layer = null;
                // No graph drawn: keep no model alive (a new graph is new anyway).
                this.previousShown = undefined;
            }
        };
    };

    configure(options: SceneOptions): void {
        this.options = options;
        this.labels.configure(options.text && options.hideOverlappingLabels);
        this.run?.fading.configure(options);
    }

    /**
     * Lays out `shown` with the engine of `method` until the returned function stops it. Called
     * after the commit, when the drawn nodes are the nodes of `shown`. A run still going is
     * stopped first, so that no engine is left running.
     */
    startRun({ shown, method }: RunInput): () => void {
        this.stopRun();
        const { model, viewGraph, restored } = shown;
        const { layer, camera } = this;
        if (layer) {
            checkNodeGroups(layer, model.nodes);
            writeNodeFade(layer, model.nodes, undefined);
        }
        this.running.set(false);
        this.labels.reset();
        camera.resetStyle(restoredZoomStyle(restored));
        // A restored view shows its zoom again; a new engine for the same graph keeps the zoom.
        if (restored && shown !== this.previousShown) {
            camera.restore(restored.transform);
        }
        this.previousShown = shown;
        if (this.svg) {
            this.viewport = this.measure.viewport(this.svg);
        }

        // The engine gives new nodes their start positions; only then can they be drawn.
        const engine = this.env.createLayout(method, {
            nodes: model.nodes,
            links: model.links,
            constraints: model.constraints,
            ...this.viewport,
            restore: layoutRestore(restored),
        });
        this.links.setLinks(model.links, viewGraph.view);
        const run = new LayoutRun(shown, engine, this.runContext);
        this.run = run;
        run.start();
        return () => {
            if (this.run === run) {
                this.stopRun();
                // No graph laid out: keep no links alive; a next run sets its own.
                this.links.setLinks([], viewGraph.view);
            }
        };
    }

    zoomToFit(): void {
        this.camera.zoomToFit();
    }

    zoomTo100(): void {
        this.camera.zoomTo100();
    }

    /** Ends the running layout where the nodes are. */
    halt(): void {
        this.run?.engine.halt();
    }

    /** Stops the run and saves its view as it is left (ADR-011 A22). */
    private stopRun(): void {
        const { run, camera } = this;
        if (!run) {
            return;
        }
        // The drag still needs the engine of the run.
        this.drag.cancel();
        run.stop();
        this.run = undefined;
        this.labels.cancel();
        const { shown } = run;
        saveView(this.env.views, shown.viewGraph.graph, shown.model.nodes, {
            running: !run.ended,
            transform: camera.transform,
            zoomStyle: camera.style,
            ...shown.sizing,
        });
    }

    /** G17, G18: fit once per run, unless a view restored at rest keeps its zoom. */
    private runEnded(run: LayoutRun, first: boolean): void {
        if (first && this.options.autoZoom && !isRestoredAtRest(run.shown.restored)) {
            this.camera.zoomToFit();
        }
        this.labels.schedule();
    }

    private drawn(): DrawnNodes | undefined {
        const nodes = this.run?.shown.model.nodes;
        return this.layer && nodes ? { layer: this.layer, nodes } : undefined;
    }

    private readonly interaction: InteractionHandlers = {
        nodes: () => this.run?.shown.model.nodes,
        drag: (node, event) => {
            if (this.svg) {
                this.drag.start(node, this.svg, event);
            }
        },
        select: node => this.env.actions.selectNode(node),
        deselect: () => this.env.actions.deselect(),
        remove: nodeId => this.env.actions.removeNode(nodeId),
        open: componentId => this.env.actions.openComponent(componentId),
        fadeTo: nodeId => this.run?.fading.fadeTo(nodeId, this.options),
        fadeIn: () => this.run?.fading.fadeIn(),
    };
}
