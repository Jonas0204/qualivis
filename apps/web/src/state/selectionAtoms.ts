import { buildViewModel, graphSettings, metricRows, type VisualIcon } from '@qualivis/core';
import { atom } from 'jotai';
import { analysisResultAtom } from './analysisAtoms';
import {
    createFileSelection,
    createNodeSelection,
    isSelectionOf,
    type NodeSelection,
    type SelectableNode,
} from './selection';

/** The selected nodes; null when nothing is selected, as in the legacy app. */
export const selectionAtom = atom<NodeSelection[] | null>(null);

/** The node the code quality panel shows: the first selected one. */
export const selectedNodeAtom = atom(get => get(selectionAtom)?.[0]);

/** The metric bars of that node. */
export const selectedMetricRowsAtom = atom(get => {
    const node = get(selectedNodeAtom);
    return node ? metricRows(node) : [];
});

/** Ids of the selected nodes. */
export const selectedIdsAtom = atom<ReadonlySet<string>>(
    get => new Set(get(selectionAtom)?.map(node => node.id))
);

/**
 * Icons of the nodes of the app graph by id, for a file selected in the file tree (ADR-011 A9).
 * The icons do not depend on the size metric, so the default one is enough.
 */
const appIconsAtom = atom(get => {
    const result = get(analysisResultAtom);
    const icons = new Map<string, VisualIcon[]>();
    if (!result) {
        return icons;
    }
    const { nodes } = buildViewModel(result.appGraph, {
        view: 'app',
        sizeMetric: graphSettings.defaultSizeMetric,
        nodeSizesBasedOnMetrics: true,
    });
    for (const node of nodes) {
        icons.set(node.id, node.icons ?? []);
    }
    return icons;
});

/**
 * Selects one node (legacy DataService.selectNode): a node of the graph, or the function of a
 * preview circle.
 */
export const selectNodeAtom = atom(null, (get, set, node: SelectableNode) => {
    // A second click, e.g. to end the fading: the same selection again, so nothing renders.
    if (isSelectionOf(get(selectionAtom), node)) {
        return;
    }
    set(selectionAtom, [createNodeSelection(node)]);
});

/** Selects all components of a file (legacy DataService.selectFile). */
export const selectFileAtom = atom(null, (get, set, fileName: string) => {
    const result = get(analysisResultAtom);
    set(
        selectionAtom,
        result
            ? createFileSelection(result.fileMap, result.report, fileName, get(appIconsAtom))
            : []
    );
});

/** Clears the selection (legacy DataService.deselectNodes sets null). */
export const deselectAtom = atom(null, (_get, set) => {
    set(selectionAtom, null);
});
