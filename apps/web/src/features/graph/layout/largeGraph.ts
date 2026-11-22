import type { LayoutNode } from './types';

/**
 * From these sizes on a graph is "large": it is laid out in a way that costs less per frame
 * (P08-S09). Smaller graphs keep the legacy way, one tick loop on the main thread, which is fast
 * enough for them.
 */
export const largeGraph = {
    /** Nodes from which the layout runs in a web worker with the grid collision. */
    workerNodes: 300,
};

export const runsInWorker = (nodes: readonly LayoutNode[]): boolean =>
    nodes.length >= largeGraph.workerNodes;
