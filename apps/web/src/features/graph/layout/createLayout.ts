import type { ReactConstraint, Settings } from '@qualivis/core';
import { createForceLayout, type ForceLayoutOptions } from './forceLayout';
import { runsInWorker } from './largeGraph';
import type { LayoutEngine } from './types';
import { createWorkerLayout } from './workerLayout';

/** Nodes, links, area size and the React method order (empty in the app view, see buildViewModel). */
export type LayoutOptions = Omit<ForceLayoutOptions, 'flow' | 'gridCollide'> & {
    constraints: readonly ReactConstraint[];
};

/** The layout method; the graph knows only this key, so a new method changes only `layout/`. */
export type LayoutKey = 'force' | 'flow';

/** The method of the settings: "Vertical flow layout" (`colaLayout`) adds the flow rules. */
export const layoutKey = ({ colaLayout }: Required<Pick<Settings, 'colaLayout'>>): LayoutKey =>
    colaLayout ? 'flow' : 'force';

export type LayoutFactory = (method: LayoutKey, options: LayoutOptions) => LayoutEngine;

/**
 * The engine of the method (graph.component.ts:571-613): the force layout, with the flow rules and
 * the React method order for `flow`. A large graph is laid out in a web worker, where the browser
 * has them (not in the tests).
 */
export const createLayout: LayoutFactory = (method, { constraints, ...options }) => {
    const forceOptions = method === 'flow' ? { ...options, flow: { constraints } } : options;
    return runsInWorker(options.nodes) && typeof Worker !== 'undefined'
        ? createWorkerLayout(forceOptions)
        : createForceLayout(forceOptions);
};
