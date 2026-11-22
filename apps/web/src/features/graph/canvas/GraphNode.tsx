import { mainRadius, type View, type VisualNode } from '@qualivis/core';
import { type CSSProperties, memo } from 'react';
import { countEvent } from '../../../lib/perfStats';
import { fadeTransition } from '../scene/fade';
import { NodeShape } from './NodeShape';
import { PreviewCircles } from './PreviewCircles';

type GraphNodeProps = {
    node: VisualNode;
    view: View;
    /** Setting "text": label and icons. */
    text: boolean;
    /** Setting: ring colour of metric warnings and errors. */
    currentSizeMetricErrorHighlighting: boolean;
    selected: boolean;
    /** Cluster colours. */
    fill?: string;
    stroke?: string;
    /** Overlapping label (LabelScheduler): hidden, the node shows it as tooltip instead. */
    labelHidden: boolean;
};

const styles = {
    node: { cursor: 'pointer', outline: 'none', transition: fadeTransition },
    // The camera sets the font size on the zoom group.
    label: {
        fontSize: 'var(--qv-label-font-size, 14px)',
        dominantBaseline: 'central',
        textAnchor: 'middle',
        pointerEvents: 'none',
        fill: 'var(--colorText)',
    },
    hidden: { display: 'none' },
    icon: {
        fontFamily: 'var(--qv-font-icons), monospace',
        textAnchor: 'middle',
        dominantBaseline: 'central',
    },
} satisfies Record<string, CSSProperties>;

const ringOf = (node: VisualNode, highlight: boolean) => {
    if (!highlight) {
        return undefined;
    }
    if (node.warn) {
        return 'warn';
    }
    return node.error ? 'error' : undefined;
};

/**
 * One node of the graph: circles, preview circles (app view) and label with icons, at 0, 0. Its
 * position and fading are not React's: the scene writes them (nodeWriters) and handles its events.
 * `memo` with flat props: the compiler memoizes the list of GraphNodes as a whole, so without it
 * every selection would render all nodes.
 */
export const GraphNode = memo(
    ({
        node,
        view,
        text,
        currentSizeMetricErrorHighlighting,
        selected,
        fill,
        stroke,
        labelHidden,
    }: GraphNodeProps) => {
        countEvent('render.GraphNode');
        const labelText = node.label || node.id;
        const tooltip = text && labelHidden;

        return (
            <g className="node" style={styles.node}>
                <NodeShape
                    node={node}
                    radius={mainRadius(node.width, view)}
                    selected={selected}
                    ring={ringOf(node, currentSizeMetricErrorHighlighting)}
                    fill={fill}
                    stroke={stroke}
                />
                {view === 'app' && node.functions && <PreviewCircles node={node} />}
                {text && (
                    <text style={styles.label}>
                        <tspan style={tooltip ? styles.hidden : undefined}>{labelText}</tspan>
                        <tspan dy="1.2em" x={0}>
                            {node.icons?.map((icon, index) => (
                                // Index as key: a node can have the same icon twice.
                                <tspan
                                    key={index}
                                    style={{ ...styles.icon, fill: `var(--qv-${icon.class})` }}
                                >
                                    {icon.icon}
                                </tspan>
                            ))}
                        </tspan>
                    </text>
                )}
                {tooltip && <title>{labelText}</title>}
            </g>
        );
    }
);
