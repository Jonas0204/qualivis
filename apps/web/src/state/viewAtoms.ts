import { atom } from 'jotai';
import { analysisResultAtom } from './analysisAtoms';
import { componentIdAtom } from './componentIdAtom';
import { selectViewGraph } from './selectViewGraph';

export type ViewMode = 'upload' | 'graph';

export const viewModeAtom = atom<ViewMode>('upload');

/**
 * Setting "fullScreen": the graph without the side panels. Not saved; a reload starts without it.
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
