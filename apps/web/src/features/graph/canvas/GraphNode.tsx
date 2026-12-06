import { css, cx } from '@emotion/css';
import { mainRadius, type View, type VisualNode } from '@qualivis/core';
import { memo } from 'react';
import { countEvent } from '../../../lib/perfStats';
import { fadeTransition } from '../scene/fade';
import { NodeShape } from './NodeShape';
import { PreviewCircles } from './PreviewCircles';

type GraphNodeProps = {
    node: VisualNode;
    view: View;
    selected: boolean;
    /** Cluster colours. */
    fill?: string;
    stroke?: string;
    /** Overlapping label (LabelScheduler): hidden, the node shows it as tooltip instead. */
    labelHidden: boolean;
};

const nodeStyle = css`
    cursor: pointer;
    outline: none;
    transition: ${fadeTransition};
`;

/** The camera sets the font size on the zoom group. */
const labelStyle = css`
    font-size: var(--qv-label-font-size, 14px);
    dominant-baseline: central;
    text-anchor: middle;
    pointer-events: none;
    fill: var(--colorText);
`;

const iconStyle = css`
    font-family: var(--qv-font-icons), monospace;
    text-anchor: middle;
    dominant-baseline: central;
`;

/** Inline: it changes per node and render. */
const hidden = { display: 'none' };

/**
 * One node of the graph: circles, preview circles (app view) and label with icons, at 0, 0. Its
 * position and fading are not React's: the scene writes them (nodeWriters) and handles its events.
 * `memo` with flat props: the compiler memoizes the list of GraphNodes as a whole, so without it
 * every selection would render all nodes.
 */
export const GraphNode = memo(
    ({ node, view, selected, fill, stroke, labelHidden }: GraphNodeProps) => {
        countEvent('render.GraphNode');
        const { unit } = node;

        return (
            <g className={cx('node', nodeStyle)}>
                <NodeShape
                    node={unit}
                    radius={mainRadius(node.width, view)}
                    selected={selected}
                    fill={fill}
                    stroke={stroke}
                />
                {view === 'app' && unit.type === 'component' && (
                    <PreviewCircles width={node.width} functions={unit.functions} />
                )}
                <text className={labelStyle}>
                    <tspan style={labelHidden ? hidden : undefined}>{unit.label}</tspan>
                    <tspan dy="1.2em" x={0}>
                        {node.icons.map((icon, index) => (
                            // Index as key: a node can have the same icon twice.
                            <tspan
                                key={index}
                                className={iconStyle}
                                style={{ fill: `var(--qv-${icon.class})` }}
                            >
                                {icon.icon}
                            </tspan>
                        ))}
                    </tspan>
                </text>
                {labelHidden && <title>{unit.label}</title>}
            </g>
        );
    }
);
