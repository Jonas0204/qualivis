import { css, cx } from '@emotion/css';
import { graphSettings } from '@qualivis/core';
import type { RefCallback } from 'react';
import { countEvent } from '../../../lib/perfStats';
import { fadeTransition } from '../scene/fade';

const layerStyle = css`
    stroke: ${graphSettings.linkColor};
    stroke-opacity: ${graphSettings.linkOpacity};
    /* Set on the zoom group (Camera); the lines inherit it. */
    stroke-width: var(--qv-link-stroke-width, ${graphSettings.linkStrokeWidth});
    fill: none;
`;

const groupStyle = css`
    transition: ${fadeTransition};
`;

/** Not see-through, like the marker of the legend (GraphDefs). */
const headsStyle = css`
    fill: ${graphSettings.linkColor};
    stroke: none;
`;

type GraphLinksProps = { bind: RefCallback<SVGGElement> };

/**
 * The links of the graph as six paths instead of one element per link: the kept links
 * and the ones that fade, each with a path of solid lines, of dashed lines and of arrow heads.
 * Lines of one path do not darken where they cross. React draws the paths empty; the scene writes
 * them (LinkWriter).
 */
export const GraphLinks = ({ bind }: GraphLinksProps) => {
    countEvent('render.GraphLinks');
    return (
        <g ref={bind} className={cx('links', layerStyle)}>
            {['kept', 'rest'].map(group => (
                <g key={group} className={groupStyle}>
                    <path />
                    <path strokeDasharray="4 2" />
                    <path className={headsStyle} />
                </g>
            ))}
        </g>
    );
};
