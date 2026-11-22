import { useReducer, useState } from 'react';
import type { ViewGraph } from '../../../state/selectViewGraph';
import type { SavedViews } from '../savedViews';
import { type GraphModelAction, graphModel, initialGraphModel } from './graphModel';

const showOrClear = (
    viewGraph: ViewGraph | undefined,
    nodeSizesBasedOnMetrics: boolean,
    saved: SavedViews
): GraphModelAction =>
    viewGraph ? { type: 'show', viewGraph, nodeSizesBasedOnMetrics, saved } : { type: 'clear' };

/**
 * The model of the graph view (graphModel) for the current graph. The saved views (ADR-011 A22)
 * live as long as the graph view; a new analysis brings new graphs, which have none.
 */
export const useGraphModel = (
    viewGraph: ViewGraph | undefined,
    nodeSizesBasedOnMetrics: boolean
) => {
    const [views] = useState<SavedViews>(() => new WeakMap());
    const [state, dispatch] = useReducer(graphModel, undefined, () =>
        graphModel(initialGraphModel, showOrClear(viewGraph, nodeSizesBasedOnMetrics, views))
    );
    // Another graph or other node sizes: a new model while rendering, not after the commit.
    const { shown } = state;
    if (
        shown?.viewGraph !== viewGraph ||
        (shown && shown.sizing.nodeSizesBasedOnMetrics !== nodeSizesBasedOnMetrics)
    ) {
        dispatch(showOrClear(viewGraph, nodeSizesBasedOnMetrics, views));
    }

    return {
        state,
        views,
        removeNode: (nodeId: string) => dispatch({ type: 'remove', nodeId }),
        sizeBy: (metric: string) => dispatch({ type: 'sizeBy', metric }),
    };
};
