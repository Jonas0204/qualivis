import { defaultSettings, type Settings } from '@qualivis/core';
import { useAtomValue, useSetAtom } from 'jotai';
import { useState } from 'react';
import { countEvent } from '../../lib/perfStats';
import type { NodeSelection } from '../../state/selection';
import { deselectAtom, selectionAtom, selectNodeAtom } from '../../state/selectionAtoms';
import { componentIdAtom, viewGraphAtom } from '../../state/viewAtoms';
import { GraphCanvas } from './canvas/GraphCanvas';
import { GraphActions } from './GraphActions';
import { Legend } from './Legend';
import { createLayout as createDefaultLayout, type LayoutFactory } from './layout/createLayout';
import { useGraphModel } from './model/useGraphModel';
import type { CameraMeasure } from './scene/camera';
import type { LabelMeasure } from './scene/labels';
import { useFitOnFullScreen, useGraphScene } from './scene/useGraphScene';
import { useSelectComponentFile } from './useSelectComponentFile';
import './graph.css';

/** The settings of the graph; full screen is an atom of its own until the settings come (P07). */
export type GraphOptions = Omit<Required<Settings>, 'fullScreen'>;

/** `createLayout`, `measure` and `measureLabel` are read once, when the graph view mounts. */
export type GraphViewProps = {
    /** Builds the layout engine; tests pass a fake one. */
    createLayout?: LayoutFactory;
    /** The legacy defaults until the settings come in P07. */
    settings?: GraphOptions;
    /** Measurements for zoom to fit; tests pass fixed ones, since jsdom has no layout. */
    measure?: CameraMeasure;
    /** Measures a label for hiding overlapping labels; tests pass fixed values, as for `measure`. */
    measureLabel?: LabelMeasure;
};

const selectedIds = (selection: readonly NodeSelection[] | null): ReadonlySet<string> =>
    new Set(selection?.map(node => node.id));

/**
 * Graph of the current view with legend and action bars. The model decides which graph is shown;
 * the scene lays it out and does pan, zoom, drag, fading and labels (ADR-021).
 */
export const GraphView = ({
    createLayout = createDefaultLayout,
    settings = defaultSettings,
    measure,
    measureLabel,
}: GraphViewProps) => {
    countEvent('render.GraphView');
    const viewGraph = useAtomValue(viewGraphAtom);
    const selection = useAtomValue(selectionAtom);
    const selectNode = useSetAtom(selectNodeAtom);
    const deselect = useSetAtom(deselectAtom);
    const openComponent = useSetAtom(componentIdAtom);
    const graph = useGraphModel(viewGraph, settings.nodeSizesBasedOnMetrics);
    const { shown, sizeMetric } = graph.state;
    const scene = useGraphScene({
        createLayout,
        measure,
        measureLabel,
        views: graph.views,
        actions: { selectNode, deselect, openComponent, removeNode: graph.removeNode },
        options: settings,
        shown,
    });
    useFitOnFullScreen(scene);
    useSelectComponentFile(viewGraph);
    // G15: cluster colours; the legacy app kept them on when the view changed.
    const [showCluster, setShowCluster] = useState(false);

    return (
        <div className="qv-graph-area">
            {shown && (
                <>
                    <GraphCanvas
                        scene={scene}
                        nodes={shown.model.nodes}
                        view={shown.viewGraph.view}
                        options={settings}
                        showCluster={showCluster}
                        selected={selectedIds(selection)}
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
