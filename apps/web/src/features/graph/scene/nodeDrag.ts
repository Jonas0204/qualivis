import type { LayoutEngine, LayoutNode } from '../layout/types';
import { suppressNextClick, svgPoint, trackPointer } from './pointerGesture';
import { invert, type ZoomTransform } from './zoomMath';

export type NodeDragContext = {
    /** The engine of the running layout; dragging does nothing without one. */
    engine: () => LayoutEngine | undefined;
    transform: () => ZoomTransform;
    /** Reports when a drag starts and ends; no fading while dragging. */
    dragging: (dragging: boolean) => void;
};

type RunningDrag = {
    /** Stops following the pointer. */
    stop: () => void;
    /** Stops following the pointer and ends the drag without pinning the node. */
    cancel: () => void;
};

/**
 * Drags nodes like d3-drag 1.x did in the legacy app (graph.component.ts:703-708, 1091-1120): the
 * node keeps its offset to the pointer, the engine reacts as in its legacy drag handler. The drag
 * starts with the first move, so a pointer down without a move stays a click.
 */
export class NodeDrag {
    private readonly context: NodeDragContext;
    private running: RunningDrag | undefined;

    constructor(context: NodeDragContext) {
        this.context = context;
    }

    /** Pointer down on the group of `node` in `svg`. */
    start(node: LayoutNode, svg: SVGSVGElement, event: PointerEvent): void {
        // d3-drag default filter: left button only, without Ctrl (Ctrl+click removes the node).
        if (event.ctrlKey || event.button !== 0) {
            return;
        }
        // No pan: d3-drag stops the mouse down at the node.
        event.stopPropagation();

        // A second finger or pen on another node ends the running drag first. Otherwise its node
        // would stay fixed and clicks would no longer fade.
        this.running?.cancel();

        const { context } = this;
        const view = svg.ownerDocument.defaultView ?? window;
        const start = { x: event.clientX, y: event.clientY };
        const grabbed = invert(context.transform(), svgPoint(svg, event));
        // d3-drag subject: the position at pointer down, minus the pointer in graph coordinates.
        const offset = { x: (node.x ?? 0) - grabbed.x, y: (node.y ?? 0) - grabbed.y };
        let engine: LayoutEngine | undefined;

        /** Ends the drag; false if it never started, so the pointer down stays a click. */
        const finish = (pin: boolean): boolean => {
            this.running = undefined;
            if (!engine) {
                return false;
            }
            engine.dragEnd(node, { pin });
            context.dragging(false);
            return true;
        };

        const stop = trackPointer(view, event.pointerId, {
            move: move => {
                if (!engine) {
                    if (move.clientX === start.x && move.clientY === start.y) {
                        return;
                    }
                    engine = context.engine();
                    if (!engine) {
                        return;
                    }
                    context.dragging(true);
                }
                const pointer = invert(context.transform(), svgPoint(svg, move));
                engine.drag(node, { x: pointer.x + offset.x, y: pointer.y + offset.y });
            },
            end: up => {
                // Shift on release pins the node in the force layout.
                if (finish(up.type === 'pointerup' && up.shiftKey)) {
                    suppressNextClick(view);
                }
            },
        });
        this.running = {
            stop,
            cancel: () => {
                stop();
                finish(false);
            },
        };
    }

    /**
     * Ends a running drag without pinning its node, e.g. when the layout run ends: otherwise the
     * held node would keep its fixed position in the next run and in the saved view.
     */
    cancel(): void {
        this.running?.cancel();
    }
}
