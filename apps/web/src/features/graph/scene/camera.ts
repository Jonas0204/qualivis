import { graphSettings } from '@qualivis/core';
import type { Rect } from '../../../lib/isColliding';
import { animate, interpolateFrame, writeFrame, type ZoomFrame } from './cameraAnimation';
import { bindGestures } from './gestures';
import { createStore } from './store';
import {
    easeCubicInOut,
    easeOut,
    fitTransform,
    identityTransform,
    interpolateTransform,
    labelFontSize,
    linkStrokeWidth,
    type Viewport,
    wheelTransitionDuration,
    type ZoomTransform,
    zoomLevel,
} from './zoomMath';

/** Measurements for zoom to fit and the layout; jsdom has no layout, so tests pass fixed values. */
export type CameraMeasure = {
    /** Bounding box of the drawn graph in graph coordinates. */
    bounds: (zoomGroup: SVGGElement) => Rect;
    viewport: (svg: SVGSVGElement) => Viewport;
};

export const browserMeasure: CameraMeasure = {
    bounds: zoomGroup => zoomGroup.getBBox(),
    viewport: svg => ({ width: svg.clientWidth, height: svg.clientHeight }),
};

/** Duration of zoom to fit: the default duration of d3 transitions. */
const fitDuration = 250;

/** What follows the camera. */
export type CameraListeners = {
    /** The scale has changed. */
    onZoom: (k: number) => void;
    /** The link width set by zooming has changed (arrow heads). */
    onLinkWidth: (width: number) => void;
};

type Animation = {
    /** `wheel` eases what is on screen to the transform, which is set at once. */
    mode: 'wheel' | 'fit';
    cancel: () => void;
};

/**
 * Pan and zoom of the graph, without React: the transform, the label size and link width of the
 * scale, the zoom level of the "{n}%" button and the animations of wheel and zoom to fit.
 * It writes the zoom group itself, so that neither pans nor animations render anything.
 */
export class Camera {
    readonly percent = createStore(zoomLevel(identityTransform.k));
    private readonly measure: CameraMeasure;
    private readonly listeners: CameraListeners;
    private current = identityTransform;
    private shown: ZoomFrame | undefined;
    private animation: Animation | undefined;
    private svg: SVGSVGElement | null = null;
    private group: SVGGElement | null = null;
    private lastScale: number | undefined;
    private lastLinkWidth = graphSettings.linkStrokeWidth;

    constructor(measure: CameraMeasure, listeners: CameraListeners) {
        this.measure = measure;
        this.listeners = listeners;
    }

    /** The current transform, also while an animation is on its way to it. */
    get transform(): ZoomTransform {
        return this.current;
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

    /** Centres the graph, as large as it fits or at exactly `scale` (1 = 100 %). */
    zoomToFit(scale?: number): void {
        if (!this.svg || !this.group) {
            return;
        }
        const target = fitTransform(
            this.measure.bounds(this.group),
            this.measure.viewport(this.svg),
            scale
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

    /** Shows `transform` at once: panning, or the zoom of a view shown before. */
    moveTo(transform: ZoomTransform): void {
        this.stopAnimation();
        this.apply(transform);
        this.show(this.frame());
    }

    /**
     * The wheel transition:
     * the transform is set at once, what is on screen eases from where it is, also in the middle
     * of a transition. Animated here instead of with CSS: Chrome draws a CSS transform transition
     * of a large SVG group as a scaled layer, and large graphs flickered.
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
        this.percent.set(zoomLevel(transform.k));
        this.tellLinkWidth();
        if (transform.k !== this.lastScale) {
            this.lastScale = transform.k;
            this.listeners.onZoom(transform.k);
        }
    }

    private frame(): ZoomFrame {
        return {
            transform: this.current,
            labelFontSize: labelFontSize(this.current.k),
            linkStrokeWidth: linkStrokeWidth(this.current.k),
        };
    }

    private show(frame: ZoomFrame): void {
        this.shown = frame;
        if (this.group) {
            writeFrame(this.group, frame);
        }
    }

    private tellLinkWidth(): void {
        const width = linkStrokeWidth(this.current.k);
        if (width === this.lastLinkWidth) {
            return;
        }
        this.lastLinkWidth = width;
        this.listeners.onLinkWidth(width);
    }
}
