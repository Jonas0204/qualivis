import {
    buildViewModel,
    graphSettings,
    qualityMetrics,
    type ViewModel,
    withoutNodes,
} from '@qualivis/core';
import type { ViewGraph } from '../../../state/selectViewGraph';
import {
    type NodeSizing,
    placeLike,
    restoreView,
    type SavedView,
    type SavedViews,
} from '../savedViews';

/** The graph on screen. */
export type Shown = {
    viewGraph: ViewGraph;
    removedIds: readonly string[];
    sizing: NodeSizing;
    model: ViewModel;
    restored: SavedView | undefined;
};

export type GraphModelState = {
    sizeMetric: string;
    shown: Shown | undefined;
};

export type GraphModelAction =
    | { type: 'show'; viewGraph: ViewGraph; nodeSizesBasedOnMetrics: boolean; saved: SavedViews }
    | { type: 'clear' }
    | { type: 'remove'; nodeId: string }
    | { type: 'sizeBy'; metric: string };

export const initialGraphModel: GraphModelState = {
    sizeMetric: graphSettings.defaultSizeMetric,
    shown: undefined,
};

/**
 * A new copy for every graph: the layout writes positions into its nodes and links, so they must
 * not be the value of an atom. Clusters and constraints leave out the removed nodes, as the legacy
 * restart computed them again (createSimulation, 563-574).
 */
const buildModel = (viewGraph: ViewGraph, removedIds: readonly string[], sizing: NodeSizing) =>
    buildViewModel(withoutNodes(viewGraph.graph, removedIds), { view: viewGraph.view, ...sizing });

/**
 * A restart of the same graph goes on
 * from where the nodes are, so they have positions before they are drawn.
 */
const restart = (shown: Shown, removedIds: readonly string[], sizing: NodeSizing): Shown => {
    const model = buildModel(shown.viewGraph, removedIds, sizing);
    placeLike(model.nodes, new Map(shown.model.nodes.map(node => [node.id, node])));
    return { ...shown, removedIds, sizing, model, restored: undefined };
};

/**
 * What the graph view shows. Not strictly pure: `show` reads the saved views and `remove` and
 * `sizeBy` read the positions the layout wrote; both only write into the new model.
 */
export const graphModel = (state: GraphModelState, action: GraphModelAction): GraphModelState => {
    switch (action.type) {
        case 'show': {
            const { viewGraph, nodeSizesBasedOnMetrics, saved } = action;
            // component only metrics make no sense in the component view.
            const sizeMetric =
                viewGraph.view === 'component' && qualityMetrics[state.sizeMetric]?.componentOnly
                    ? graphSettings.defaultSizeMetric
                    : state.sizeMetric;
            // G5: another graph (other view, new analysis) shows all nodes again.
            const removedIds = state.shown?.viewGraph === viewGraph ? state.shown.removedIds : [];
            const sizing = { sizeMetric, nodeSizesBasedOnMetrics };
            const model = buildModel(viewGraph, removedIds, sizing);
            const restored = restoreView(saved.get(viewGraph.graph), model.nodes, sizing);
            return { sizeMetric, shown: { viewGraph, removedIds, sizing, model, restored } };
        }
        case 'clear':
            return { ...state, shown: undefined };
        case 'remove':
            return state.shown
                ? {
                      ...state,
                      shown: restart(
                          state.shown,
                          [...state.shown.removedIds, action.nodeId],
                          state.shown.sizing
                      ),
                  }
                : state;
        case 'sizeBy': {
            const shown =
                state.shown &&
                restart(state.shown, state.shown.removedIds, {
                    ...state.shown.sizing,
                    sizeMetric: action.metric,
                });
            return { sizeMetric: action.metric, shown };
        }
    }
};
