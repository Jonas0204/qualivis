import type { VisualNode } from '@qualivis/core';
import type { Rect } from '../../../lib/isColliding';
import { formatRounded } from '../../../lib/round';
import { fadedOpacity } from './fade';
import { forEachNodeGroup } from './sceneIndex';

// The node groups get position and fading from here, not from React (P08-S09; the legacy app also
// set them in its tick and fade handlers, graph.component.ts:657-671, 711-809). Each writer keeps
// what it wrote last per group and writes only changes, so that a frame or a fade touches few
// styles; React leaves these attributes alone, as it never sets them.

type Written = { transform?: string; hidden?: boolean; opacity?: string; indirect?: boolean };

const written = new WeakMap<SVGElement, Written>();

const writtenOf = (group: SVGElement): Written => {
    let state = written.get(group);
    if (!state) {
        state = {};
        written.set(group, state);
    }
    return state;
};

const inside = (x: number, y: number, area: Rect) =>
    x >= area.x && x <= area.x + area.width && y >= area.y && y <= area.y + area.height;

/**
 * Moves the node groups to the node positions. A node without position yet is hidden; with
 * `area`, so is every node outside of it (most of a large graph is out of sight while it is laid
 * out), and its transform stays as it was.
 */
export const writeNodePositions = (
    layer: SVGGElement,
    nodes: readonly VisualNode[],
    area?: Rect
): void => {
    forEachNodeGroup(layer, nodes, (group, { x, y }) => {
        const state = writtenOf(group);
        const shown = x !== undefined && y !== undefined && (!area || inside(x, y, area));
        if (shown) {
            const transform = `translate(${formatRounded(x)}, ${formatRounded(y)})`;
            if (state.transform !== transform) {
                group.setAttribute('transform', transform);
                state.transform = transform;
            }
        }
        if ((state.hidden ?? false) === shown) {
            group.style.display = shown ? '' : 'none';
            state.hidden = !shown;
        }
    });
};

/** The nodes that stay visible while the graph is faded to a node (fadeGraph). */
export type NodeFade = {
    /** The node itself and every node connected to it. */
    opaqueNodes: ReadonlySet<string>;
    /** Nodes reached only indirectly; they get a light fill. */
    indirectNodes: ReadonlySet<string>;
};

/**
 * Fades the nodes that do not stay visible and gives the indirect ones a light fill (CSS variable
 * of the main circle, NodeShape); without `fade` every node shows normally again.
 */
export const writeNodeFade = (
    layer: SVGGElement,
    nodes: readonly VisualNode[],
    fade: NodeFade | undefined
): void => {
    forEachNodeGroup(layer, nodes, (group, { id }) => {
        const state = writtenOf(group);
        const opacity = fade && !fade.opaqueNodes.has(id) ? fadedOpacity : '';
        if ((state.opacity ?? '') !== opacity) {
            group.style.opacity = opacity;
            state.opacity = opacity;
        }
        const indirect = fade?.indirectNodes.has(id) ?? false;
        if ((state.indirect ?? false) !== indirect) {
            if (indirect) {
                group.style.setProperty('--qv-node-fill', 'var(--qv-graph-indirect-fill)');
            } else {
                group.style.removeProperty('--qv-node-fill');
            }
            state.indirect = indirect;
        }
    });
};
