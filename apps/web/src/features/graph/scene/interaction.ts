import type { VisualNode } from '@qualivis/core';
import type { SelectableNode } from '../../../state/selection';
import { type NodeHit, nodeAt } from './sceneIndex';

/** What clicks and the pointer do to the graph; the scene connects it to the current run. */
export type InteractionHandlers = {
    /** The drawn nodes; undefined while no layout runs. */
    nodes: () => readonly VisualNode[] | undefined;
    drag: (node: VisualNode, event: PointerEvent) => void;
    select: (node: SelectableNode) => void;
    deselect: () => void;
    remove: (nodeId: string) => void;
    open: (componentId: string) => void;
    fadeTo: (nodeId: string) => void;
    fadeIn: () => void;
};

/**
 * Clicks on a node (legacy onNodeClick and createPreviewCircles, graph.component.ts:825-827,
 * 1030-1048): a preview circle selects its function (G4, raw graph nodes have no icons, Q5), the
 * overlay circle selects the node (G1) or removes it with Ctrl (G5); each fades to the node, only
 * the removal does not: the legacy fading of that click reached only the nodes drawn before the
 * restart.
 */
const click = (hit: NodeHit, event: MouseEvent, handlers: InteractionHandlers) => {
    const { node } = hit;
    const fn = hit.fn === undefined ? undefined : node.functions?.[hit.fn];
    if (fn) {
        handlers.select({ id: fn.id, label: fn.label, type: fn.type, report: fn.report });
    } else if (hit.overlay && event.ctrlKey) {
        // Also no deselect by the background.
        event.stopPropagation();
        handlers.remove(node.id);
        return;
    } else if (hit.overlay) {
        handlers.select(node);
    }
    handlers.fadeTo(node.id);
};

/**
 * The events of the nodes, as native listeners on their layer instead of seven handlers on each
 * node (delegation). Returns a function that removes them.
 */
export const bindNodeEvents = (layer: SVGGElement, handlers: InteractionHandlers): (() => void) => {
    const hitOf = (target: EventTarget | null) => {
        const nodes = handlers.nodes();
        return nodes && nodeAt(layer, nodes, target);
    };
    /** The node the pointer comes to or leaves; moves between parts of one node do neither. */
    const crossed = (event: PointerEvent) => {
        const node = hitOf(event.target)?.node;
        return node !== hitOf(event.relatedTarget)?.node ? node : undefined;
    };
    const controller = new AbortController();
    const { signal } = controller;

    layer.addEventListener(
        'pointerdown',
        event => {
            const hit = hitOf(event.target);
            if (hit) {
                handlers.drag(hit.node, event);
            }
        },
        { signal }
    );
    layer.addEventListener(
        'click',
        event => {
            const hit = hitOf(event.target);
            if (hit) {
                click(hit, event, handlers);
            }
        },
        { signal }
    );
    // G3 (legacy createNodeGroup, graph.component.ts:693-701): a component of the app graph with
    // inner functions opens its component view (useUrlState adds `?id=`). Components without a
    // graph have no functions; there the legacy handler threw on `functions.length`, here nothing
    // happens.
    layer.addEventListener(
        'dblclick',
        event => {
            const node = hitOf(event.target)?.node;
            if (node?.id.startsWith('/') && (node.functions?.length ?? 0) >= 1) {
                handlers.open(node.id);
            }
        },
        { signal }
    );
    // G6: fade while the pointer is over a node with Ctrl held.
    layer.addEventListener(
        'pointerover',
        event => {
            const node = event.ctrlKey ? crossed(event) : undefined;
            if (node) {
                handlers.fadeTo(node.id);
            }
        },
        { signal }
    );
    layer.addEventListener(
        'pointerout',
        event => {
            if (event.ctrlKey && crossed(event)) {
                handlers.fadeIn();
            }
        },
        { signal }
    );
    return () => controller.abort();
};

/** G7 (legacy deselectNodes, graph.component.ts:1172-1177): a click on the background itself. */
export const bindBackgroundEvents = (
    svg: SVGSVGElement,
    handlers: Pick<InteractionHandlers, 'deselect' | 'fadeIn'>
): (() => void) => {
    const controller = new AbortController();
    svg.addEventListener(
        'click',
        event => {
            if (event.target === svg) {
                handlers.fadeIn();
                handlers.deselect();
            }
        },
        { signal: controller.signal }
    );
    return () => controller.abort();
};
