import type { LayoutNode } from './types';

/**
 * Nodes from which a graph is "large": its layout runs in a web worker with the grid collision,
 * which costs less per frame. Smaller graphs keep one tick loop on the
 * main thread, which is fast enough for them.
 */
export const workerNodes = 300;

export const runsInWorker = (nodes: readonly LayoutNode[]): boolean => nodes.length >= workerNodes;
