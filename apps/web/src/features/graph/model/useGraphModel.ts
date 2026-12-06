import type { MetricId } from '@qualivis/core';
import { useReducer, useState } from 'react';
import type { ViewGraph } from '../../../state/selectViewGraph';
import type { SavedViews } from '../savedViews';
import { type GraphModelAction, graphModel, initialGraphModel } from './graphModel';

const showOrClear = (viewGraph: ViewGraph | undefined, saved: SavedViews): GraphModelAction =>
    viewGraph ? { type: 'show', viewGraph, saved } : { type: 'clear' };

/**
 * The model of the graph view (graphModel) for the current graph. The saved views
 * live as long as the graph view; a new analysis brings new graphs, which have none.
 */
export const useGraphModel = (viewGraph: ViewGraph | undefined) => {
    const [views] = useState<SavedViews>(() => new WeakMap());
    const [state, dispatch] = useReducer(graphModel, undefined, () =>
        graphModel(initialGraphModel, showOrClear(viewGraph, views))
    );
    // Another graph: a new model while rendering, not after the commit.
    if (state.shown?.viewGraph !== viewGraph) {
        dispatch(showOrClear(viewGraph, views));
    }

    return {
        state,
        views,
        removeNode: (nodeId: string) => dispatch({ type: 'remove', nodeId }),
        sizeBy: (metric: MetricId) => dispatch({ type: 'sizeBy', metric }),
    };
};
