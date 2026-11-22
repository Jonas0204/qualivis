import type { VisualNode } from '@qualivis/core';

// The one place that knows how the drawn nodes belong to the nodes of the model: GraphNodes draws
// one group per node in the order of `nodes`, so the group at index i is the node at index i.
// This holds after the commit; the cleanup of a layout effect (a run's stop) runs while React
// mutates the DOM, so a stopped run never writes through it.

/** The group of every node, with the node. */
export const forEachNodeGroup = (
    layer: SVGGElement,
    nodes: readonly VisualNode[],
    visit: (group: SVGElement, node: VisualNode) => void
): void => {
    const groups = layer.children;
    nodes.forEach((node, index) => {
        const group = groups[index];
        if (group instanceof SVGElement) {
            visit(group, node);
        }
    });
};

/** Fails in development when the layer does not hold one group per node. */
export const checkNodeGroups = (layer: SVGGElement, nodes: readonly VisualNode[]): void => {
    if (import.meta.env.DEV && layer.children.length !== nodes.length) {
        throw new Error(
            `graph: ${layer.children.length} node groups drawn for ${nodes.length} nodes`
        );
    }
};

/** What an event hit: the node, and the preview circle or the overlay circle of it. */
export type NodeHit = {
    node: VisualNode;
    group: SVGElement;
    /** Index of the function whose preview circle was hit (G4). */
    fn?: number;
    /** The overlay circle, the one that selects and removes (G1, G5). */
    overlay: boolean;
};

/** The node whose group holds `target`; undefined outside of the nodes. */
export const nodeAt = (
    layer: SVGGElement,
    nodes: readonly VisualNode[],
    target: EventTarget | null
): NodeHit | undefined => {
    if (!(target instanceof Element)) {
        return undefined;
    }
    const group = target.closest('g.node');
    if (!(group instanceof SVGElement) || group.parentNode !== layer) {
        return undefined;
    }
    const node = nodes[Array.prototype.indexOf.call(layer.children, group)];
    if (!node) {
        return undefined;
    }
    const fn = target.closest('[data-function]')?.getAttribute('data-function');
    return {
        node,
        group,
        fn: fn ? Number(fn) : undefined,
        overlay: target.closest('[data-part="overlay"]') !== null,
    };
};

/** The label text of a node group (GraphNode), undefined without the setting "text". */
export const labelOf = (group: Element): SVGTSpanElement | undefined =>
    group.querySelector<SVGTSpanElement>(':scope > text > tspan') ?? undefined;
