import { suppressNextClick, svgPoint, trackPointer } from './pointerGesture';
import {
    type Grip,
    gripTransform,
    invert,
    wheelFactor,
    type ZoomTransform,
    zoomAt,
} from './zoomMath';

/** What the gestures move: the camera. */
export type GestureTarget = {
    transform: () => ZoomTransform;
    /** Shows a new transform at once (pan, pinch). */
    moveTo: (transform: ZoomTransform) => void;
    /** Eases to a new transform (wheel). */
    wheelTo: (transform: ZoomTransform) => void;
    /** Ends a running wheel transition at its target. */
    endWheel: () => void;
    /** Stops a running animation, also a zoom to fit, where it is going to or where it is. */
    interrupt: () => void;
};

/** A pointer that holds the graph (d3-zoom touch0 and touch1) and how to stop following it. */
type HeldGrip = Grip & { pointerId: number; stop: () => void };

/**
 * Pan and zoom like d3-zoom 1.x with the legacy setup (createSVG, graph.component.ts:472-528):
 * wheel zooms around the pointer, dragging the background pans, two fingers zoom on touch screens,
 * no double click or double tap zoom. As in d3-zoom, a pointer down with Ctrl or with another
 * button than the left one does nothing. Deviation: Ctrl+wheel (a pinch on the touchpad) zooms the
 * graph like in d3-zoom 3; d3-zoom 1.x left it to the browser, which zoomed the whole page
 * (ADR-011 A12). Node groups stop the pointer down of a drag (NodeDrag). Returns a function that
 * removes the listeners and stops the gestures.
 */
export const bindGestures = (svg: SVGSVGElement, target: GestureTarget): (() => void) => {
    // At most two, like touch0 and touch1 in d3-zoom; a mouse holds with one.
    let grips: HeldGrip[] = [];
    let moved = false;
    const view = svg.ownerDocument.defaultView ?? window;

    // Passive: false, so that preventDefault keeps the page from scrolling.
    const onWheel = (event: WheelEvent) => {
        const current = target.transform();
        const factor = wheelFactor(event.deltaY, event.deltaMode, event.ctrlKey);
        const next = zoomAt(current, svgPoint(svg, event), factor);
        // Like d3-zoom: a wheel event that does not change the scale stays with the browser.
        if (next.k === current.k) {
            return;
        }
        event.preventDefault();
        target.wheelTo(next);
    };

    const onPointerDown = (event: PointerEvent) => {
        // Legacy: every mouse down on the graph ends the wheel transition.
        target.endWheel();
        if (event.ctrlKey || event.button !== 0) {
            return;
        }
        const held = grips.filter(grip => grip.pointerId !== event.pointerId);
        // Like d3-zoom: a third finger does nothing.
        if (held.length === 2) {
            return;
        }
        // A grip of the same pointer missed its pointer up; it starts again.
        for (const grip of grips) {
            if (grip.pointerId === event.pointerId) {
                grip.stop();
            }
        }
        if (held.length === 0) {
            moved = false;
        }

        // d3-zoom interrupts a running zoom to fit on mouse down.
        target.interrupt();
        const start = { x: event.clientX, y: event.clientY };
        const screen = svgPoint(svg, event);
        const grip: HeldGrip = {
            pointerId: event.pointerId,
            screen,
            graph: invert(target.transform(), screen),
            stop: () => undefined,
        };
        grip.stop = trackPointer(view, event.pointerId, {
            move: move => {
                moved = moved || move.clientX !== start.x || move.clientY !== start.y;
                grip.screen = svgPoint(svg, move);
                const [first, second] = grips;
                if (first) {
                    target.moveTo(gripTransform(target.transform(), first, second));
                }
            },
            end: () => {
                grips = grips.filter(other => other !== grip);
                const [rest] = grips;
                if (rest) {
                    // d3-zoom: the finger left pans on from the graph point under it now.
                    rest.graph = invert(target.transform(), rest.screen);
                } else if (moved) {
                    suppressNextClick(view);
                }
            },
        });
        grips = [...held, grip];
    };

    svg.addEventListener('wheel', onWheel, { passive: false });
    svg.addEventListener('pointerdown', onPointerDown);
    return () => {
        svg.removeEventListener('wheel', onWheel);
        svg.removeEventListener('pointerdown', onPointerDown);
        for (const grip of grips) {
            grip.stop();
        }
        grips = [];
    };
};
