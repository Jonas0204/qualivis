import { createForceLayout, type ForceLayoutOptions } from './forceLayout';
import { runsInWorker } from './largeGraph';
import type { LayoutEngine } from './types';
import { createWorkerLayout } from './workerLayout';

/** Nodes, links, area size and the React method order (empty in the app view, see buildViewModel). */
export type LayoutOptions = Omit<ForceLayoutOptions, 'gridCollide'>;

export type LayoutFactory = (options: LayoutOptions) => LayoutEngine;

/**
 * The force layout with the vertical flow rules and the React method order. A large graph is laid
 * out in a web worker, where the browser has them (not in the tests).
 */
export const createLayout: LayoutFactory = options =>
    runsInWorker(options.nodes) && typeof Worker !== 'undefined'
        ? createWorkerLayout(options)
        : createForceLayout(options);
