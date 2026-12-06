import {
    buildViewModel,
    graphSettings,
    type MetricId,
    qualityMetrics,
    type ViewModel,
    withoutNodes,
} from '@qualivis/core';
import type { ViewGraph } from '../../../state/selectViewGraph';
import { placeLike, restoreView, type SavedView, type SavedViews } from '../savedViews';

/** The graph on screen. */
export type Shown = {
    viewGraph: ViewGraph;
    removedIds: readonly string[];
    sizeMetric: MetricId;
    model: ViewModel;
    restored: SavedView | undefined;
};

export type GraphModelState = {
    sizeMetric: MetricId;
    shown: Shown | undefined;
};

export type GraphModelAction =
    | { type: 'show'; viewGraph: ViewGraph; saved: SavedViews }
    | { type: 'clear' }
    | { type: 'remove'; nodeId: string }
    | { type: 'sizeBy'; metric: MetricId };

export const initialGraphModel: GraphModelState = {
    sizeMetric: graphSettings.defaultSizeMetric,
    shown: undefined,
};

/**
 * A new copy for every graph: the layout writes positions into its nodes and links, so they must
 * not be the value of an atom. Clusters and constraints leave out the removed nodes.
 */
const buildModel = (viewGraph: ViewGraph, removedIds: readonly string[], sizeMetric: MetricId) =>
    buildViewModel(withoutNodes(viewGraph.graph, removedIds), { view: viewGraph.view, sizeMetric });

/**
 * A restart of the same graph goes on
 * from where the nodes are, so they have positions before they are drawn.
 */
const restart = (shown: Shown, removedIds: readonly string[], sizeMetric: MetricId): Shown => {
    const model = buildModel(shown.viewGraph, removedIds, sizeMetric);
    placeLike(model.nodes, new Map(shown.model.nodes.map(node => [node.id, node])));
    return { ...shown, removedIds, sizeMetric, model, restored: undefined };
};

/**
 * What the graph view shows. Not strictly pure: `show` reads the saved views and `remove` and
 * `sizeBy` read the positions the layout wrote; both only write into the new model.
 */
export const graphModel = (state: GraphModelState, action: GraphModelAction): GraphModelState => {
    switch (action.type) {
        case 'show': {
            const { viewGraph, saved } = action;
            // component only metrics make no sense in the component view.
            const sizeMetric =
                viewGraph.view === 'component' && qualityMetrics[state.sizeMetric].componentOnly
                    ? graphSettings.defaultSizeMetric
                    : state.sizeMetric;
            // Another graph (other view, new analysis) shows all nodes again.
            const removedIds = state.shown?.viewGraph === viewGraph ? state.shown.removedIds : [];
            const model = buildModel(viewGraph, removedIds, sizeMetric);
            const restored = restoreView(saved.get(viewGraph.graph), model.nodes, sizeMetric);
            return { sizeMetric, shown: { viewGraph, removedIds, sizeMetric, model, restored } };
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
                          state.shown.sizeMetric
                      ),
                  }
                : state;
        case 'sizeBy': {
            const shown =
                state.shown && restart(state.shown, state.shown.removedIds, action.metric);
            return { sizeMetric: action.metric, shown };
        }
    }
};
