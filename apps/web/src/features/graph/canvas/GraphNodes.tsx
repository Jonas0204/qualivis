import { clusterPaint, type Settings, type View, type VisualNode } from '@qualivis/core';
import { useSyncExternalStore } from 'react';
import { countEvent } from '../../../lib/perfStats';
import type { GraphScene } from '../scene/GraphScene';
import { GraphNode } from './GraphNode';

export type GraphNodeOptions = Pick<
    Required<Settings>,
    'text' | 'currentSizeMetricErrorHighlighting'
>;

type GraphNodesProps = {
    scene: Pick<GraphScene, 'bindNodes' | 'hiddenLabels'>;
    nodes: readonly VisualNode[];
    view: View;
    options: GraphNodeOptions;
    showCluster: boolean;
    selected: ReadonlySet<string>;
};

/**
 * One group per node, in the order of `nodes` (sceneIndex). The scene binds the layer for the
 * events and writes position and fading of the groups; here only what they show changes.
 */
export const GraphNodes = ({
    scene,
    nodes,
    view,
    options,
    showCluster,
    selected,
}: GraphNodesProps) => {
    countEvent('render.GraphNodes');
    // Destructured: the compiler takes an object whose members go to `ref` for a ref itself.
    const { bindNodes, hiddenLabels } = scene;
    const hidden = useSyncExternalStore(hiddenLabels.subscribe, hiddenLabels.get);

    return (
        <g ref={bindNodes} className="nodes">
            {nodes.map(node => {
                const paint = clusterPaint(node.cluster, view, showCluster);
                return (
                    <GraphNode
                        key={node.id}
                        node={node}
                        view={view}
                        text={options.text}
                        currentSizeMetricErrorHighlighting={
                            options.currentSizeMetricErrorHighlighting
                        }
                        selected={selected.has(node.id)}
                        fill={paint?.fill}
                        stroke={paint?.stroke}
                        labelHidden={hidden.has(node.id)}
                    />
                );
            })}
        </g>
    );
};
