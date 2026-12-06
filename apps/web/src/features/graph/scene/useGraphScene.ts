import { useAtomValue } from 'jotai';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { fullScreenAtom } from '../../../state/viewAtoms';
import type { Shown } from '../model/graphModel';
import { GraphScene, type SceneEnv } from './GraphScene';

type GraphSceneInput = SceneEnv & {
    /** Undefined without a graph. */
    shown: Shown | undefined;
};

/**
 * The scene of a graph view: one for its life, made with what is fixed (`env`). The shown graph
 * goes to it after the commit; a new graph is a new run.
 */
export const useGraphScene = ({ shown, ...env }: GraphSceneInput): GraphScene => {
    const [scene] = useState(() => new GraphScene(env));
    // A layout effect: a restored view shows its zoom and positions before the paint.
    useLayoutEffect(() => (shown ? scene.startRun(shown) : undefined), [scene, shown]);
    return scene;
};

/**
 * Switching full screen fits the graph in. After the commit, when the area has its new size.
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
