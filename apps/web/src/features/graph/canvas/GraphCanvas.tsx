import { css, cx } from '@emotion/css';
import type { View, VisualNode } from '@qualivis/core';
import { type ReactNode, useId } from 'react';
import type { GraphScene } from '../scene/GraphScene';
import { GraphDefs } from './GraphDefs';
import { GraphLinks } from './GraphLinks';
import { GraphNodes } from './GraphNodes';
import { GraphDefsContext } from './graphDefsContext';

/** The SVG fills the graph area. */
const svgStyle = css`
    position: absolute;
    display: block;
    width: 100%;
    height: 100%;
    user-select: none;
    /* d3-zoom and d3-drag set this, so touch input pans and drags instead of scrolling */
    touch-action: none;
`;

type GraphCanvasProps = {
    scene: Pick<
        GraphScene,
        'bindSvg' | 'bindZoomGroup' | 'bindLinks' | 'bindNodes' | 'hiddenLabels'
    >;
    nodes: readonly VisualNode[];
    view: View;
    /** Cluster colours ("Toggle cluster"); off by default. */
    showCluster: boolean;
    /** Drawn after the SVG with the ids of its defs, e.g. the legend. */
    children?: ReactNode;
};

/**
 * SVG of the graph. React draws which nodes there are and how they look; the scene binds the
 * layers and writes where everything is (zoom, positions, links, fading).
 */
export const GraphCanvas = ({ scene, nodes, view, showCluster, children }: GraphCanvasProps) => {
    // Unique ids per graph, so that two graphs in one document do not share their defs. Only
    // letters, digits, "_" and "-", so the ids also work in url(#…).
    const id = useId().replace(/[^\w-]/g, '');
    const defIds = { arrowhead: `qv-arrowhead-${id}`, hatch: `qv-hatch-${id}` };
    // Destructured: the compiler takes an object whose members go to `ref` for a ref itself.
    const { bindSvg, bindZoomGroup, bindLinks } = scene;

    return (
        <GraphDefsContext value={defIds}>
            <svg
                ref={bindSvg}
                className={cx('qv-graph', svgStyle)}
                role="img"
                aria-label="Component graph"
            >
                <GraphDefs />
                <g ref={bindZoomGroup} className="zoom-group">
                    <GraphLinks bind={bindLinks} />
                    <GraphNodes scene={scene} nodes={nodes} view={view} showCluster={showCluster} />
                </g>
            </svg>
            {children}
        </GraphDefsContext>
    );
};
