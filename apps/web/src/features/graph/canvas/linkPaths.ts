import { linkEnd, mainRadius, type View, type VisualLink } from '@qualivis/core';
import { round } from '../../../lib/round';
import type { Bounds } from '../zoom/zoomMath';
import { point } from './nodePositions';

/**
 * The arrow head of a link: a triangle from (0, -5) and (0, 5) to (10, 0) in a 10 × 10 view box,
 * drawn 8 stroke widths large, with the point (9, 0) on the end of the line. The legend draws it as
 * marker (GraphDefs), the graph as path (linkPathData).
 */
export const arrowMarker = { viewBoxSize: 10, refX: 9, size: 8 };

/** The links of one bundle: drawn as one path of lines (two if some are dashed) and one of arrows. */
export type LinkBundle = { solid: VisualLink[]; dashed: VisualLink[] };

/** `kept` shows at full opacity, `rest` fades while the graph is faded to a node (useFade). */
export type LinkBundles = { kept: LinkBundle; rest: LinkBundle };

/**
 * Sorts the links into the bundles. Without `opaque` all are kept; with it, the links that stay
 * visible while the graph is faded.
 */
export const bundleLinks = (
    links: readonly VisualLink[],
    opaque?: ReadonlySet<VisualLink>
): LinkBundles => {
    const bundles: LinkBundles = {
        kept: { solid: [], dashed: [] },
        rest: { solid: [], dashed: [] },
    };
    for (const link of links) {
        const bundle = !opaque || opaque.has(link) ? bundles.kept : bundles.rest;
        (link.inherits ? bundle.dashed : bundle.solid).push(link);
    }
    return bundles;
};

type LineCoordinates = { x1: number; y1: number; x2: number; y2: number };

/**
 * From the centre of the source to the edge of the target (legacy tick,
 * graph.component.ts:657-671). Undefined while both are on the same spot: the legacy line got NaN
 * coordinates and did not show.
 */
const linkCoordinates = (link: VisualLink, view: View): LineCoordinates | undefined => {
    const start = point(link.source);
    const end = linkEnd(start, point(link.target), mainRadius(link.target.width, view));
    if (Number.isNaN(end.x) || Number.isNaN(end.y)) {
        return undefined;
    }
    return { x1: start.x, y1: start.y, x2: end.x, y2: end.y };
};

// Plain numbers: it runs for every link in every frame of a large layout.
const outside = ({ source, target }: VisualLink, area: Bounds) => {
    const x1 = source.x ?? 0;
    const y1 = source.y ?? 0;
    const x2 = target.x ?? 0;
    const y2 = target.y ?? 0;
    return (
        Math.max(x1, x2) < area.x ||
        Math.min(x1, x2) > area.x + area.width ||
        Math.max(y1, y2) < area.y ||
        Math.min(y1, y2) > area.y + area.height
    );
};

export type LinkPathData = {
    /** Path of all lines (linkCoordinates). */
    lines: string;
    /** Path of all arrow heads, each as large as the marker of a line with this stroke width. */
    heads: string;
};

/**
 * The paths of the links at the current node positions. A link whose ends are on the same spot is
 * left out; with `area`, also every link that lies outside of it.
 */
export const linkPathData = (
    links: readonly VisualLink[],
    view: View,
    strokeWidth: number,
    area?: Bounds
): LinkPathData => {
    const unit = (arrowMarker.size * strokeWidth) / arrowMarker.viewBoxSize;
    const tip = (arrowMarker.viewBoxSize - arrowMarker.refX) * unit;
    const back = arrowMarker.refX * unit;
    const half = (arrowMarker.viewBoxSize / 2) * unit;
    let lines = '';
    let heads = '';
    for (const link of links) {
        // The line lies between the centres of its nodes, so they tell whether it is outside.
        const line = area && outside(link, area) ? undefined : linkCoordinates(link, view);
        if (!line) {
            continue;
        }
        const { x1, y1, x2, y2 } = line;
        lines += `M${round(x1)},${round(y1)}L${round(x2)},${round(y2)}`;
        const length = Math.hypot(x2 - x1, y2 - y1);
        if (length === 0) {
            continue;
        }
        const dx = (x2 - x1) / length;
        const dy = (y2 - y1) / length;
        const baseX = x2 - dx * back;
        const baseY = y2 - dy * back;
        heads +=
            `M${round(baseX - dy * half)},${round(baseY + dx * half)}` +
            `L${round(x2 + dx * tip)},${round(y2 + dy * tip)}` +
            `L${round(baseX + dy * half)},${round(baseY - dx * half)}Z`;
    }
    return { lines, heads };
};
