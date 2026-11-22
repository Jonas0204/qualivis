import type { VisualNode } from '@qualivis/core';
import type { Bounds } from '../zoom/zoomMath';

/** Position of a node; the layout places every node before it is drawn. */
export const point = (node: { x?: number; y?: number }) => ({ x: node.x ?? 0, y: node.y ?? 0 });

const inside = (x: number, y: number, area: Bounds) =>
    x >= area.x && x <= area.x + area.width && y >= area.y && y <= area.y + area.height;

/** The node groups hidden here, so that their style need not be read in every frame. */
const hidden = new WeakSet<Element>();

/** Shows or hides a node group; only on a change, so most frames do not touch its style. */
const show = (group: SVGElement, shown: boolean) => {
    if (hidden.has(group) !== shown) {
        return;
    }
    group.style.display = shown ? '' : 'none';
    if (shown) {
        hidden.delete(group);
    } else {
        hidden.add(group);
    }
};

/**
 * Moves the node groups of a layer (GraphNodes, in the order of `nodes`) to the node positions
 * without React, so that a layout frame does not render the graph again (P08-S09; the legacy app
 * also set the attributes in its tick handler, graph.component.ts:657-671). With `area`, nodes
 * outside of it are hidden instead of moved: most of a large graph is out of sight while it is laid
 * out.
 */
export const writeNodePositions = (
    layer: SVGGElement,
    nodes: readonly VisualNode[],
    area?: Bounds
): void => {
    nodes.forEach((node, index) => {
        const group = layer.children[index];
        if (!(group instanceof SVGElement)) {
            return;
        }
        const x = node.x ?? 0;
        const y = node.y ?? 0;
        const shown = !area || inside(x, y, area);
        if (shown) {
            group.setAttribute('transform', `translate(${x}, ${y})`);
        }
        show(group, shown);
    });
};
