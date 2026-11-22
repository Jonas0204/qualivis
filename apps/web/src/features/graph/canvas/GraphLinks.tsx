import { graphSettings } from '@qualivis/core';
import type { CSSProperties, RefCallback } from 'react';
import { countEvent } from '../../../lib/perfStats';
import { fadeTransition } from '../scene/fade';

const styles = {
    layer: {
        stroke: graphSettings.linkColor,
        strokeOpacity: graphSettings.linkOpacity,
        // Set on the zoom group (Camera); the lines inherit it.
        strokeWidth: `var(--qv-link-stroke-width, ${graphSettings.linkStrokeWidth})`,
        fill: 'none',
    },
    group: { transition: fadeTransition },
    // Not see-through, like the marker of the legend (GraphDefs).
    heads: { fill: graphSettings.linkColor, stroke: 'none' },
} satisfies Record<string, CSSProperties>;

type GraphLinksProps = { bind: RefCallback<SVGGElement> };

/**
 * The links of the graph as six paths instead of one element per link (P08-S09): the kept links
 * and the ones that fade, each with a path of solid lines, of dashed lines and of arrow heads.
 * Lines of one path do not darken where they cross. React draws the paths empty; the scene writes
 * them (LinkWriter).
 */
export const GraphLinks = ({ bind }: GraphLinksProps) => {
    countEvent('render.GraphLinks');
    return (
        <g ref={bind} className="links" style={styles.layer}>
            {['kept', 'rest'].map(group => (
                <g key={group} style={styles.group}>
                    <path />
                    <path strokeDasharray="4 2" />
                    <path style={styles.heads} />
                </g>
            ))}
        </g>
    );
};
