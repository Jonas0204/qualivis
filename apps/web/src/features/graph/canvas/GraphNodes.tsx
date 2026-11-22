import {
    clusterPaint,
    graphSettings,
    type View,
    type VisualLink,
    type VisualNode,
} from '@qualivis/core';
import {
    memo,
    type Ref,
    type RefCallback,
    useCallback,
    useImperativeHandle,
    useLayoutEffect,
    useRef,
} from 'react';
import { countEvent } from '../../../lib/perfStats';
import type { PositionWriter } from './GraphLinks';
import { GraphNode, type GraphNodeSettings, type NodeEvents } from './GraphNode';
import { writeNodePositions } from './nodePositions';
import type { GraphFade } from './useFade';

type GraphNodesProps = {
    nodes: readonly VisualNode[];
    view: View;
    settings: GraphNodeSettings;
    showCluster: boolean;
    selected?: ReadonlySet<string>;
    fade?: GraphFade<VisualLink>;
    hiddenLabels?: ReadonlySet<string>;
    labelRef?: (nodeId: string) => RefCallback<SVGTSpanElement>;
    events?: NodeEvents;
    writerRef?: Ref<PositionWriter>;
};

/** Fill of indirectly connected nodes while faded (graph.component.ts:787). */
const indirectFill = 'var(--qv-graph-indirect-fill)';

/**
 * The nodes of the graph. Memoized on props that pan and zoom leave alone, so that a wheel step or
 * a pan move renders no node (P08-S09). React draws the groups without position; the writer moves
 * them after a new set of nodes and in every layout frame (GraphCanvas).
 */
export const GraphNodes = memo(
    ({
        nodes,
        view,
        settings,
        showCluster,
        selected,
        fade,
        hiddenLabels,
        labelRef,
        events,
        writerRef,
    }: GraphNodesProps) => {
        countEvent('render.GraphNodes');
        const layer = useRef<SVGGElement>(null);
        const write = useCallback<PositionWriter>(
            area => {
                if (layer.current) {
                    writeNodePositions(layer.current, nodes, area);
                }
            },
            [nodes]
        );
        useLayoutEffect(() => write(), [write]);
        useImperativeHandle(writerRef, () => write, [write]);

        return (
            <g ref={layer} className="nodes">
                {nodes.map(node => {
                    const paint = clusterPaint(node.cluster, view, showCluster);
                    const opaque = fade?.opaqueNodes.has(node.id);
                    return (
                        <GraphNode
                            key={node.id}
                            node={node}
                            view={view}
                            settings={settings}
                            selected={selected?.has(node.id)}
                            fill={fade?.indirectNodes.has(node.id) ? indirectFill : paint?.fill}
                            stroke={paint?.stroke}
                            opacity={fade && (opaque ? 1 : graphSettings.fadeOpacity)}
                            labelHidden={hiddenLabels?.has(node.id)}
                            labelRef={labelRef?.(node.id)}
                            events={events}
                        />
                    );
                })}
            </g>
        );
    }
);
