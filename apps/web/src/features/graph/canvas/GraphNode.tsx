import { mainRadius, type Node, type Settings, type View, type VisualNode } from '@qualivis/core';
import {
    type CSSProperties,
    memo,
    type MouseEvent as ReactMouseEvent,
    type PointerEvent as ReactPointerEvent,
    type Ref,
} from 'react';
import { countEvent } from '../../../lib/perfStats';
import { NodeShape } from './NodeShape';
import { PreviewCircles } from './PreviewCircles';

export type GraphNodeSettings = Pick<Settings, 'text' | 'currentSizeMetricErrorHighlighting'>;

type Handler<E> = (node: VisualNode, event: E) => void;

/** What a node reports to the graph view; every handler gets the node. */
export type NodeEvents = {
    /** Starts dragging (useNodeDrag). */
    onPointerDown?: Handler<ReactPointerEvent<SVGGElement>>;
    /** Click on the overlay circle; the label lets clicks through (`pointer-events: none`). */
    onCircleClick?: Handler<ReactMouseEvent<SVGCircleElement>>;
    /** Click on a preview circle (G4); it goes on to `onClick` of the node. */
    onPreviewClick?: (fn: Node, node: VisualNode, event: ReactMouseEvent<SVGCircleElement>) => void;
    onClick?: Handler<ReactMouseEvent<SVGGElement>>;
    onDoubleClick?: Handler<ReactMouseEvent<SVGGElement>>;
    onPointerEnter?: Handler<ReactPointerEvent<SVGGElement>>;
    onPointerLeave?: Handler<ReactPointerEvent<SVGGElement>>;
};

type GraphNodeProps = {
    node: VisualNode;
    view: View;
    settings: GraphNodeSettings;
    selected?: boolean;
    /** Cluster colour, or the fill of an indirect node while faded. */
    fill?: string;
    stroke?: string;
    /** Set while the graph is faded. */
    opacity?: number;
    /** Overlapping label (useLabelCollision): hidden, the node shows it as tooltip instead. */
    labelHidden?: boolean;
    labelRef?: Ref<SVGTSpanElement>;
    events?: NodeEvents;
};

const styles = {
    // The easing is d3.easeCubicInOut, like the fade transition of the legacy graph.
    node: {
        cursor: 'pointer',
        outline: 'none',
        transition: 'opacity 250ms cubic-bezier(0.65, 0, 0.35, 1)',
    },
    // GraphCanvas sets the font size on the zoom group.
    label: {
        fontSize: 'var(--qv-label-font-size, 14px)',
        dominantBaseline: 'central',
        textAnchor: 'middle',
        pointerEvents: 'none',
        fill: 'var(--colorText)',
    },
    icon: {
        fontFamily: 'var(--qv-font-icons), monospace',
        textAnchor: 'middle',
        dominantBaseline: 'central',
    },
} satisfies Record<string, CSSProperties>;

/** `transform` of a node group at the node position. */
export const nodeTransform = (node: { x?: number; y?: number }): string =>
    `translate(${node.x ?? 0}, ${node.y ?? 0})`;

const ringOf = (node: VisualNode, highlight?: boolean) => {
    if (!highlight) {
        return undefined;
    }
    if (node.warn) {
        return 'warn';
    }
    return node.error ? 'error' : undefined;
};

/**
 * One node of the graph: circles, preview circles (app view) and label with icons. Renders again
 * only when a prop changes; while the layout runs, writePositions moves it without React.
 */
export const GraphNode = memo(
    ({
        node,
        view,
        settings,
        selected = false,
        fill,
        stroke,
        opacity,
        labelHidden = false,
        labelRef,
        events = {},
    }: GraphNodeProps) => {
        // The layout moves `node` in place; compiled, the transform would stay cached by node identity.
        'use no memo';
        countEvent('render.GraphNode');
        const on = <E,>(handler?: Handler<E>) => handler && ((event: E) => handler(node, event));
        const labelText = node.label || node.id;
        const tooltip = settings.text && labelHidden;

        return (
            // biome-ignore lint/a11y/noStaticElementInteractions: mouse only like the legacy graph; keyboard access to the nodes follows in P08-S07
            <g
                className="node"
                transform={nodeTransform(node)}
                style={{ ...styles.node, opacity }}
                onPointerDown={on(events.onPointerDown)}
                onClick={on(events.onClick)}
                onDoubleClick={on(events.onDoubleClick)}
                onPointerEnter={on(events.onPointerEnter)}
                onPointerLeave={on(events.onPointerLeave)}
            >
                <NodeShape
                    node={node}
                    radius={mainRadius(node.width, view)}
                    selected={selected}
                    ring={ringOf(node, settings.currentSizeMetricErrorHighlighting)}
                    fill={fill}
                    stroke={stroke}
                    onOverlayClick={on(events.onCircleClick)}
                />
                {view === 'app' && node.functions && (
                    <PreviewCircles node={node} onClick={events.onPreviewClick} />
                )}
                {settings.text && (
                    <text style={styles.label}>
                        <tspan ref={labelRef} style={tooltip ? { display: 'none' } : undefined}>
                            {labelText}
                        </tspan>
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
