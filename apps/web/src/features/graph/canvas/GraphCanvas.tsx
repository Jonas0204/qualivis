import { graphSettings, type View, type VisualLink, type VisualNode } from '@qualivis/core';
import {
    type CSSProperties,
    type MouseEvent as ReactMouseEvent,
    type ReactNode,
    type PointerEvent as ReactPointerEvent,
    type Ref,
    type RefCallback,
    useCallback,
    useId,
    useImperativeHandle,
    useMemo,
    useRef,
} from 'react';
import { useZoomTransition, type ZoomFrame } from '../zoom/useZoomTransition';
import {
    type Bounds,
    identityTransform,
    transformAttribute,
    type ZoomStyle,
    type ZoomTransform,
} from '../zoom/zoomMath';
import { GraphDefs } from './GraphDefs';
import { GraphLinks, type PositionWriter } from './GraphLinks';
import type { GraphNodeSettings, NodeEvents } from './GraphNode';
import { GraphNodes } from './GraphNodes';
import { GraphDefsContext } from './graphDefsContext';
import type { GraphFade } from './useFade';

/** Pan and zoom state (usePanZoom) and the label and link sizes it set (nextZoomStyle). */
export type GraphZoom = ZoomStyle & {
    transform: ZoomTransform;
    /** Wheel zooming eases transform, label size and link width (useZoomTransition). */
    transition?: boolean;
};

/** Selection (§14) and fading (§12) of the graph. */
type GraphHighlight = {
    /** Ids of the selected nodes. */
    selected?: ReadonlySet<string>;
    /** Undefined while nothing is faded. */
    fade?: GraphFade<VisualLink>;
};

/** Overlapping labels (§13, useLabelCollision). */
type GraphLabels = {
    /** Ids of the nodes whose label is hidden. */
    hidden: ReadonlySet<string>;
    /** Ref of the label text of a node, for measuring. */
    ref: (nodeId: string) => RefCallback<SVGTSpanElement>;
};

export type GraphEvents = {
    /** Pointer down on the background (pan). */
    onPointerDown?: (event: ReactPointerEvent<SVGSVGElement>) => void;
    /** Any click in the SVG; on the background when the target is the SVG itself. */
    onClick?: (event: ReactMouseEvent<SVGSVGElement>) => void;
    /** The pointer down of a node has to stop the event, or the background pans too. */
    node?: NodeEvents;
};

export type GraphCanvasHandle = {
    /**
     * Moves the drawn graph to the current node positions without React, e.g. in a layout frame;
     * with `area`, only what lies inside it. False, without writing anything, when `nodes` are not
     * the drawn ones (not drawn yet): then React has to render.
     */
    move: (nodes: readonly VisualNode[], area?: Bounds) => boolean;
};

type GraphCanvasProps = {
    nodes: readonly VisualNode[];
    links: readonly VisualLink[];
    view: View;
    settings: GraphNodeSettings;
    /** Cluster colours ("Toggle cluster"); off by default as in the legacy app. */
    showCluster?: boolean;
    /** Without it the graph is drawn unscaled. */
    zoom?: GraphZoom;
    canvasRef?: Ref<GraphCanvasHandle>;
    svgRef?: Ref<SVGSVGElement>;
    zoomGroupRef?: Ref<SVGGElement>;
    events?: GraphEvents;
    highlight?: GraphHighlight;
    labels?: GraphLabels;
    /** Drawn after the SVG with the ids of its defs, e.g. the legend. */
    children?: ReactNode;
};

const unscaled: GraphZoom = { transform: identityTransform };

/**
 * Transform and the label size and link width set by zooming, without a size from zooming the
 * defaults (14 px, 0.8). The sizes are CSS variables of the zoom group, read by the labels
 * (GraphNode) and the links (GraphLinks): one style change instead of one per label and link, so
 * zooming does not render every node again.
 */
const zoomFrame = (zoom: GraphZoom): ZoomFrame => ({
    transform: zoom.transform,
    labelFontSize: zoom.labelFontSize ?? graphSettings.normalTextSize,
    linkStrokeWidth: zoom.linkStrokeWidth ?? graphSettings.linkStrokeWidth,
});

const zoomGroupStyle = ({ labelFontSize, linkStrokeWidth }: ZoomFrame) =>
    ({
        '--qv-label-font-size': `${labelFontSize}px`,
        '--qv-link-stroke-width': linkStrokeWidth,
    }) as CSSProperties;

/**
 * SVG of the graph. React draws what the nodes and links are; where they are, the layers write
 * themselves when what they draw changes, and `move` writes it in every layout frame.
 */
export const GraphCanvas = ({
    nodes,
    links,
    view,
    settings,
    showCluster = false,
    zoom = unscaled,
    canvasRef,
    svgRef,
    zoomGroupRef,
    events = {},
    highlight = {},
    labels,
    children,
}: GraphCanvasProps) => {
    // Unique ids per graph, so that two graphs in one document do not share their defs. Only
    // letters, digits, "_" and "-", so the ids also work in url(#…).
    const id = useId().replace(/[^\w-]/g, '');
    const defIds = useMemo(
        () => ({ arrowhead: `qv-arrowhead-${id}`, hatch: `qv-hatch-${id}` }),
        [id]
    );
    const { fade, selected } = highlight;
    const frame = zoomFrame(zoom);
    const groupRef = useRef<SVGGElement>(null);
    useZoomTransition(groupRef, frame, zoom.transition ?? false);
    const setGroup = useCallback(
        (group: SVGGElement | null) => {
            groupRef.current = group;
            if (typeof zoomGroupRef === 'function') {
                zoomGroupRef(group);
            } else if (zoomGroupRef) {
                zoomGroupRef.current = group;
            }
        },
        [zoomGroupRef]
    );

    const nodeWriter = useRef<PositionWriter>(null);
    const linkWriter = useRef<PositionWriter>(null);
    useImperativeHandle(
        canvasRef,
        () => ({
            move: (drawn, area) => {
                if (drawn !== nodes || !nodeWriter.current || !linkWriter.current) {
                    return false;
                }
                nodeWriter.current(area);
                linkWriter.current(area);
                return true;
            },
        }),
        [nodes]
    );

    return (
        <GraphDefsContext value={defIds}>
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: mouse only like the legacy graph; keyboard access follows in P08-S07 */}
            <svg
                ref={svgRef}
                className="qv-graph"
                role="img"
                aria-label="Component graph"
                onPointerDown={events.onPointerDown}
                onClick={events.onClick}
            >
                <GraphDefs />
                {/* legacy #zoomGroup */}
                <g
                    ref={setGroup}
                    className="zoom-group"
                    transform={transformAttribute(frame.transform)}
                    style={zoomGroupStyle(frame)}
                >
                    <GraphLinks
                        links={links}
                        view={view}
                        fade={fade}
                        // The target width: the arrow heads do not ease with the wheel transition.
                        strokeWidth={frame.linkStrokeWidth}
                        writerRef={linkWriter}
                    />
                    <GraphNodes
                        nodes={nodes}
                        view={view}
                        settings={settings}
                        showCluster={showCluster}
                        selected={selected}
                        fade={fade}
                        hiddenLabels={labels?.hidden}
                        labelRef={labels?.ref}
                        events={events.node}
                        writerRef={nodeWriter}
                    />
                </g>
            </svg>
            {children}
        </GraphDefsContext>
    );
};
