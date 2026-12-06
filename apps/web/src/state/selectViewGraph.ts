import type { AnalysisResult, Graph, View } from '@qualivis/core';

/** The graph of a view as the analysis has it (no copy) and the view it is shown in. */
export type ViewGraph = { graph: Graph; view: View };

/**
 * The graph to show, and its view: the component graph for `componentId`, the only component's
 * graph (the app graph is then empty), or the app graph. An id the analysis does not know, or one
 * of a component without a graph, shows the app graph.
 */
export const selectViewGraph = (
    { components, appGraph }: AnalysisResult,
    componentId: string | undefined
): ViewGraph | undefined => {
    const graph = componentId === undefined ? undefined : components.get(componentId)?.graph;
    if (graph) {
        return { graph, view: 'component' };
    }
    if (appGraph.nodes.length === 0) {
        const only = components.values().next().value?.graph;
        return only ? { graph: only, view: 'component' } : undefined;
    }
    return { graph: appGraph, view: 'app' };
};
