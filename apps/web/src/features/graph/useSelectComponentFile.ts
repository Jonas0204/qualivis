import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect } from 'react';
import { selectFileAtom } from '../../state/selectionAtoms';
import { splitComponentId, type ViewGraph } from '../../state/selectViewGraph';
import { componentIdAtom } from '../../state/viewAtoms';

/**
 * N10 (legacy graph.component.ts:123-130): opening a component view selects its file, also when
 * the view comes from the file tree or the URL, and when the analysis result comes later.
 */
export const useSelectComponentFile = (viewGraph: ViewGraph | undefined): void => {
    const componentId = useAtomValue(componentIdAtom);
    const selectFile = useSetAtom(selectFileAtom);
    // An unknown id shows the app view (selectViewGraph).
    const viewComponentId = viewGraph?.view === 'component' ? componentId : undefined;
    useEffect(() => {
        if (viewComponentId !== undefined) {
            selectFile(splitComponentId(viewComponentId).fileName);
        }
    }, [viewComponentId, selectFile]);
};
