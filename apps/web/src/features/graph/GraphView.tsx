import { css, cx } from '@emotion/css';
import { useAtomValue, useSetAtom } from 'jotai';
import { useState } from 'react';
import { countEvent } from '../../lib/perfStats';
import { componentIdAtom } from '../../state/componentIdAtom';
import { deselectAtom, selectUnitAtom } from '../../state/selectionAtoms';
import { viewGraphAtom } from '../../state/viewAtoms';
import { GraphCanvas } from './canvas/GraphCanvas';
import { GraphActions } from './GraphActions';
import { Legend } from './Legend';
import { createLayout as createDefaultLayout, type LayoutFactory } from './layout/createLayout';
import { useGraphModel } from './model/useGraphModel';
import type { CameraMeasure } from './scene/camera';
import type { LabelMeasure } from './scene/labels';
import { useFitOnFullScreen, useGraphScene } from './scene/useGraphScene';

/** The area of the graph; it takes the room next to the code quality panel on the graph page. */
const areaStyle = css`
    position: relative;
    height: 100%;
    flex: 1;
    min-width: 0;
    background: var(--colorBackground);
`;

/** `createLayout`, `measure` and `measureLabel` are read once, when the graph view mounts. */
export type GraphViewProps = {
    /** Builds the layout engine; tests pass a fake one. */
    createLayout?: LayoutFactory;
    /** Measurements for zoom to fit; tests pass fixed ones, since jsdom has no layout. */
    measure?: CameraMeasure;
    /** Measures a label for hiding overlapping labels; tests pass fixed values, as for `measure`. */
    measureLabel?: LabelMeasure;
};

/**
 * Graph of the current view with legend and action bars. The model decides which graph is shown;
 * the scene lays it out and does pan, zoom, drag, fading and labels.
 */
export const GraphView = ({
    createLayout = createDefaultLayout,
    measure,
    measureLabel,
}: GraphViewProps) => {
    countEvent('render.GraphView');
    const viewGraph = useAtomValue(viewGraphAtom);
    const selectNode = useSetAtom(selectUnitAtom);
    const deselect = useSetAtom(deselectAtom);
    const openComponent = useSetAtom(componentIdAtom);
    const graph = useGraphModel(viewGraph);
    const { shown, sizeMetric } = graph.state;
    const scene = useGraphScene({
        createLayout,
        measure,
        measureLabel,
        views: graph.views,
        actions: { selectNode, deselect, openComponent, removeNode: graph.removeNode },
        shown,
    });
    useFitOnFullScreen(scene);
    // Cluster colours stay on when the view changes.
    const [showCluster, setShowCluster] = useState(false);

    return (
        <div className={cx('qv-graph-area', areaStyle)}>
            {shown && (
                <>
                    <GraphCanvas
                        scene={scene}
                        nodes={shown.model.nodes}
                        view={shown.viewGraph.view}
                        showCluster={showCluster}
                    >
                        <Legend view={shown.viewGraph.view} />
                    </GraphCanvas>
                    <GraphActions
                        scene={scene}
                        view={shown.viewGraph.view}
                        cluster={{
                            available: shown.model.hasCluster,
                            visible: showCluster,
                            onVisibleChange: setShowCluster,
                        }}
                        sizeMetric={{ value: sizeMetric, onChange: graph.sizeBy }}
                    />
                </>
            )}
        </div>
    );
};
