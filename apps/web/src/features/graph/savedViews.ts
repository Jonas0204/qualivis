import type { Graph } from '@qualivis/core';
import type { LayoutNode, LayoutRestore } from './layout/types';
import type { ZoomStyle, ZoomTransform } from './scene/zoomMath';

/**
 * How a view looked when it was left (ADR-011 A22): node positions, whether the layout was still
 * running, zoom, and what the node sizes depend on.
 */
export type SavedView = {
    positions: ReadonlyMap<string, LayoutNode>;
    running: boolean;
    transform: ZoomTransform;
    zoomStyle: ZoomStyle;
    sizeMetric: string;
    nodeSizesBasedOnMetrics: boolean;
};

/** The saved views by graph; a new analysis starts without any. */
export type SavedViews = WeakMap<Graph, SavedView>;

/** What the node sizes depend on. */
export type NodeSizing = { sizeMetric: string; nodeSizesBasedOnMetrics: boolean };

/** Gives the nodes the position (and pin) of the node with the same id. */
export const placeLike = (
    nodes: readonly LayoutNode[],
    before: ReadonlyMap<string, LayoutNode>
) => {
    for (const node of nodes) {
        const old = before.get(node.id);
        if (old) {
            node.x = old.x;
            node.y = old.y;
            node.fx = old.fx;
            node.fy = old.fy;
        }
    }
};

/** The node has a position: the layout engine has started, or a saved view placed it. */
const isPlaced = (node: Pick<LayoutNode, 'x' | 'y'>) =>
    node.x !== undefined && node.y !== undefined;

/**
 * The saved view if it has the same nodes with the same sizes; then the nodes get its positions.
 * Otherwise undefined, and the view is laid out from scratch.
 */
export const restoreView = (
    saved: SavedView | undefined,
    nodes: readonly LayoutNode[],
    { sizeMetric, nodeSizesBasedOnMetrics }: NodeSizing
): SavedView | undefined => {
    const fits =
        saved !== undefined &&
        saved.sizeMetric === sizeMetric &&
        saved.nodeSizesBasedOnMetrics === nodeSizesBasedOnMetrics &&
        saved.positions.size === nodes.length &&
        nodes.every(node => saved.positions.has(node.id));
    if (!fits) {
        return undefined;
    }
    placeLike(nodes, saved.positions);
    return saved;
};

/** How the engine starts for a restored view; undefined lays it out from scratch. */
export const layoutRestore = (restored: SavedView | undefined): LayoutRestore | undefined =>
    restored && { running: restored.running };

/** A view restored at rest keeps its zoom; the others fit in after their first layout end. */
export const isRestoredAtRest = (restored: SavedView | undefined): boolean =>
    restored !== undefined && !restored.running;

/** Label size and link width of a restored view; the defaults for a new layout. */
export const restoredZoomStyle = (restored: SavedView | undefined): ZoomStyle =>
    restored?.zoomStyle ?? {};

/** The view as it is left: positions, whether the layout still ran, zoom and node sizing. */
export const saveView = (
    views: SavedViews,
    graph: Graph,
    nodes: readonly LayoutNode[],
    view: Omit<SavedView, 'positions'>
): void => {
    if (nodes.every(isPlaced)) {
        views.set(graph, { ...view, positions: new Map(nodes.map(node => [node.id, node])) });
    }
};
