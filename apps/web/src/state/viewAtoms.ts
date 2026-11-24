import type { AnalysisResult } from '@qualivis/core';
import { atom } from 'jotai';
import { analysisAtom, analysisResultAtom } from './analysisAtoms';
import { selectFileAtom } from './selectionAtoms';
import { selectViewGraph, splitComponentId } from './selectViewGraph';

export type ViewMode = 'upload' | 'graph';

export const viewModeAtom = atom<ViewMode>('upload');

const currentComponentIdAtom = atom<string | undefined>(undefined);

/** The component of the component view; opening one selects its file (N10). */
export const componentIdAtom = atom(
    get => get(currentComponentIdAtom),
    (get, set, componentId: string | undefined) => {
        if (componentId === get(currentComponentIdAtom)) {
            return;
        }
        set(currentComponentIdAtom, componentId);
        set(selectComponentFileAtom);
    }
);

/**
 * Setting "fullScreen" (G13): the graph without the side panels. Its own atom until the
 * settings come in P07.
 */
export const fullScreenAtom = atom(false);

/**
 * Graph of the current view (app or component) and its view. It is the graph of the analysis
 * result, not a copy: GraphView builds the view model, a copy the layout may change. The same
 * object as long as result and component stay: the graph model starts a new layout for a new one.
 */
export const viewGraphAtom = atom(get => {
    const result = get(analysisResultAtom);
    return result ? selectViewGraph(result, get(componentIdAtom)) : undefined;
});

/** N10 (legacy graph.component.ts:123-130): selects the file of the component view. */
const selectComponentFileAtom = atom(null, (get, set) => {
    const componentId = get(componentIdAtom);
    // An unknown id shows the app view (selectViewGraph).
    if (componentId !== undefined && get(viewGraphAtom)?.view === 'component') {
        set(selectFileAtom, splitComponentId(componentId).fileName);
    }
});

/** Shows the result of an analysis; a component view opened before it selects its file now. */
export const showResultAtom = atom(null, (_get, set, result: AnalysisResult) => {
    set(analysisAtom, { progress: undefined, result, error: undefined });
    set(selectComponentFileAtom);
});
