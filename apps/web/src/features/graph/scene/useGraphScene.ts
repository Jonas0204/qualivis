import { useAtomValue } from 'jotai';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { fullScreenAtom } from '../../../state/viewAtoms';
import { layoutKey } from '../layout/createLayout';
import type { Shown } from '../model/graphModel';
import { GraphScene, type SceneEnv, type SceneOptions } from './GraphScene';

type GraphSceneInput = SceneEnv & {
    options: SceneOptions & { colaLayout: boolean };
    /** Undefined without a graph. */
    shown: Shown | undefined;
};

/**
 * The scene of a graph view: one for its life, made with what is fixed (`env`). The options and
 * the shown graph go to it after the commit; a new graph or another layout method is a new run.
 */
export const useGraphScene = ({ options, shown, ...env }: GraphSceneInput): GraphScene => {
    const [scene] = useState(() => new GraphScene(env));
    const { fade, highlightIndirectNodes, autoZoom, hideOverlappingLabels, text } = options;
    const method = layoutKey(options);

    useLayoutEffect(
        () =>
            scene.configure({
                fade,
                highlightIndirectNodes,
                autoZoom,
                hideOverlappingLabels,
                text,
            }),
        [scene, fade, highlightIndirectNodes, autoZoom, hideOverlappingLabels, text]
    );
    // A layout effect: a restored view shows its zoom and positions before the paint.
    useLayoutEffect(
        () => (shown ? scene.startRun({ shown, method }) : undefined),
        [scene, shown, method]
    );
    return scene;
};

/**
 * G13: switching full screen fits the graph in, also without "Auto zoom" (legacy settings
 * subscription, graph.component.ts:90-93). After the commit, when the area has its new size.
 */
export const useFitOnFullScreen = (scene: Pick<GraphScene, 'zoomToFit'>): void => {
    const fullScreen = useAtomValue(fullScreenAtom);
    const fullScreenRef = useRef(fullScreen);
    useEffect(() => {
        if (fullScreenRef.current !== fullScreen) {
            fullScreenRef.current = fullScreen;
            scene.zoomToFit();
        }
    }, [scene, fullScreen]);
};
