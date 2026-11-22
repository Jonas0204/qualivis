import { graphSettings } from '@qualivis/core';
import { animate, interpolateFrame, writeFrame, type ZoomFrame } from './cameraAnimation';
import { bindGestures } from './gestures';
import { createStore } from './store';
import {
    type Bounds,
    easeCubicInOut,
    easeOut,
    fitTransform,
    identityTransform,
    interpolateTransform,
    nextZoomStyle,
    type Viewport,
    wheelTransitionDuration,
    type ZoomStyle,
    type ZoomTransform,
    zoomLevel,
} from './zoomMath';

/** Measurements for zoom to fit and the layout; jsdom has no layout, so tests pass fixed values. */
export type CameraMeasure = {
    /** Bounding box of the drawn graph in graph coordinates. */
    bounds: (zoomGroup: SVGGElement) => Bounds;
    viewport: (svg: SVGSVGElement) => Viewport;
};

export const browserMeasure: CameraMeasure = {
    bounds: zoomGroup => zoomGroup.getBBox(),
    viewport: svg => ({ width: svg.clientWidth, height: svg.clientHeight }),
};

/** Duration of zoom to fit: the default duration of d3 transitions. */
const fitDuration = 250;

type Animation = {
    /** `wheel` eases what is on screen to the transform, which is set at once. */
    mode: 'wheel' | 'fit';
    cancel: () => void;
};

/**
 * Pan and zoom of the graph, without React: the transform, the label size and link width set by
 * zooming (V5), the zoom level of the "{n}%" button and the animations of wheel and zoom to fit.
 * It writes the zoom group itself, so that neither pans nor animations render anything.
 */
export class Camera {
    readonly percent = createStore(zoomLevel(identityTransform.k));
    private readonly measure: CameraMeasure;
    private current = identityTransform;
    private zoomStyle: ZoomStyle = {};
    private shown: ZoomFrame | undefined;
    private animation: Animation | undefined;
    private svg: SVGSVGElement | null = null;
    private group: SVGGElement | null = null;
    private lastScale: number | undefined;
    private lastLinkWidth = graphSettings.linkStrokeWidth;
    private readonly zoomListeners = new Set<(k: number) => void>();
    private readonly linkWidthListeners = new Set<(width: number) => void>();

    constructor(measure: CameraMeasure) {
        this.measure = measure;
    }

    /** The current transform, also while an animation is on its way to it. */
    get transform(): ZoomTransform {
        return this.current;
    }

    get style(): ZoomStyle {
        return this.zoomStyle;
    }

    /** Pan, pinch and wheel on the SVG; returns a function that stops them. */
    bindSvg(svg: SVGSVGElement): () => void {
        this.svg = svg;
        const unbind = bindGestures(svg, {
            transform: () => this.current,
            moveTo: transform => this.moveTo(transform),
            wheelTo: transform => this.wheelTo(transform),
            endWheel: () => this.stopAnimation('wheel'),
            interrupt: () => this.stopAnimation(),
        });
        return () => {
            unbind();
            this.animation?.cancel();
            this.animation = undefined;
            if (this.svg === svg) {
                this.svg = null;
            }
        };
    }

    /** The zoom group shows the current frame at once. */
    bindGroup(group: SVGGElement | null): void {
        this.group = group;
        if (group) {
            this.stopAnimation();
            this.show(this.frame());
        }
    }

    /** Called with the scale whenever it changes. */
    onZoom(listener: (k: number) => void): () => void {
        this.zoomListeners.add(listener);
        return () => this.zoomListeners.delete(listener);
    }

    /** Called with the link width set by zooming whenever it changes (arrow heads). */
    onLinkWidth(listener: (width: number) => void): () => void {
        this.linkWidthListeners.add(listener);
        return () => this.linkWidthListeners.delete(listener);
    }

    zoomToFit(): void {
        this.fit();
    }

    /** Zoom to 100 %, centred on the graph (legacy zoomToFit(null, 1)). */
    zoomTo100(): void {
        this.fit(1);
    }

    /** Shows `transform` at once, e.g. the zoom of a view shown before (ADR-011 A22). */
    restore(transform: ZoomTransform): void {
        this.moveTo(transform);
    }

    /**
     * New sizes for a new layout run: the legacy restart drew new labels and links with the
     * default sizes; a restored view gets the sizes it had.
     */
    resetStyle(style: ZoomStyle): void {
        // A running zoom to fit goes on with the new sizes.
        this.stopAnimation('wheel');
        this.zoomStyle = style;
        this.tellLinkWidth();
        this.show(this.frame());
    }

    private moveTo(transform: ZoomTransform): void {
        this.stopAnimation();
        this.apply(transform);
        this.show(this.frame());
    }

    /**
     * The wheel transition of the legacy CSS (addTransition, graph.component.ts:512-520, 667):
     * the transform is set at once, what is on screen eases from where it is, also in the middle
     * of a transition. Animated here instead of with CSS: Chrome draws a CSS transform transition
     * of a large SVG group as a scaled layer, and large graphs flickered (P08-S09).
     */
    private wheelTo(transform: ZoomTransform): void {
        this.animation?.cancel();
        this.animation = undefined;
        const from = this.shown ?? this.frame();
        this.apply(transform);
        const to = this.frame();
        this.run('wheel', wheelTransitionDuration, t =>
            this.show(t === 1 ? to : interpolateFrame(from, to, easeOut(t)))
        );
    }

    private fit(forceScale?: number): void {
        if (!this.svg || !this.group) {
            return;
        }
        const target = fitTransform(
            this.measure.bounds(this.group),
            this.measure.viewport(this.svg),
            undefined,
            forceScale
        );
        if (!target) {
            return;
        }
        this.stopAnimation();
        const from = this.current;
        this.run('fit', fitDuration, t => {
            this.apply(t === 1 ? target : interpolateTransform(from, target, easeCubicInOut(t)));
            this.show(this.frame());
        });
    }

    private run(mode: Animation['mode'], duration: number, step: (t: number) => void): void {
        const animation: Animation = {
            mode,
            cancel: animate(duration, t => {
                if (t === 1 && this.animation === animation) {
                    this.animation = undefined;
                }
                step(t);
            }),
        };
        this.animation = animation;
    }

    /** Stops the animation (only a wheel transition with `mode`) and shows the current frame. */
    private stopAnimation(mode?: Animation['mode']): void {
        if (!this.animation || (mode && this.animation.mode !== mode)) {
            return;
        }
        this.animation.cancel();
        this.animation = undefined;
        this.show(this.frame());
    }

    private apply(transform: ZoomTransform): void {
        this.current = transform;
        this.zoomStyle = nextZoomStyle(this.zoomStyle, transform.k);
        this.percent.set(zoomLevel(transform.k));
        this.tellLinkWidth();
        if (transform.k !== this.lastScale) {
            this.lastScale = transform.k;
            for (const listener of this.zoomListeners) {
                listener(transform.k);
            }
        }
    }

    private frame(): ZoomFrame {
        return {
            transform: this.current,
            labelFontSize: this.zoomStyle.labelFontSize ?? graphSettings.normalTextSize,
            linkStrokeWidth: this.zoomStyle.linkStrokeWidth ?? graphSettings.linkStrokeWidth,
        };
    }

    private show(frame: ZoomFrame): void {
        this.shown = frame;
        if (this.group) {
            writeFrame(this.group, frame);
        }
    }

    private tellLinkWidth(): void {
        const width = this.zoomStyle.linkStrokeWidth ?? graphSettings.linkStrokeWidth;
        if (width === this.lastLinkWidth) {
            return;
        }
        this.lastLinkWidth = width;
        for (const listener of this.linkWidthListeners) {
            listener(width);
        }
    }
}
