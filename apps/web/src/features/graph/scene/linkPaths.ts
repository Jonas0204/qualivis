import { linkEnd, mainRadius, type View, type VisualLink } from '@qualivis/core';
import type { Rect } from '../../../lib/isColliding';
import { formatRounded } from '../../../lib/round';

/**
 * The arrow head of a link: a triangle from (0, -5) and (0, 5) to (10, 0) in a 10 × 10 view box,
 * drawn 8 stroke widths large, with the point (9, 0) on the end of the line. The legend draws it as
 * marker (GraphDefs), the graph as path (linkSegments).
 */
export const arrowMarker = { viewBoxSize: 10, refX: 9, size: 8 };

/** Indices of the links of one bundle: one path of lines (two if some are dashed), one of heads. */
export type LinkBundle = { solid: number[]; dashed: number[] };

/** `kept` shows at full opacity, `rest` fades while the graph is faded to a node (fade.ts). */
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
    links.forEach((link, index) => {
        const bundle = !opaque || opaque.has(link) ? bundles.kept : bundles.rest;
        (link.inherits ? bundle.dashed : bundle.solid).push(index);
    });
    return bundles;
};

type LineCoordinates = { x1: number; y1: number; x2: number; y2: number };

/**
 * From the centre of the source to the edge of the target (legacy tick,
 * graph.component.ts:657-671). Undefined while an end has no position yet, and while both are on
 * the same spot: the legacy line got NaN coordinates and did not show.
 */
const linkCoordinates = (
    { source, target }: VisualLink,
    view: View
): LineCoordinates | undefined => {
    if (
        source.x === undefined ||
        source.y === undefined ||
        target.x === undefined ||
        target.y === undefined
    ) {
        return undefined;
    }
    const start = { x: source.x, y: source.y };
    const end = linkEnd(start, { x: target.x, y: target.y }, mainRadius(target.width, view));
    if (Number.isNaN(end.x) || Number.isNaN(end.y)) {
        return undefined;
    }
    return { x1: start.x, y1: start.y, x2: end.x, y2: end.y };
};

// Plain numbers: it runs for every link in every frame of a large layout.
const outside = ({ source, target }: VisualLink, area: Rect) => {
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

/** The path data of each link by index: its line and its arrow head, empty where left out. */
export type LinkSegments = {
    lines: string[];
    heads: string[];
    /** x1, y1, x2, y2 of each line, NaN where left out. */
    ends: Float64Array;
};

export const emptySegments = (): LinkSegments => ({
    lines: [],
    heads: [],
    ends: new Float64Array(),
});

/**
 * The path data of each link at the current node positions, each arrow head as large as the
 * marker of a line with this stroke width. A link with an end without position or with both ends
 * on the same spot is left out; with `area`, also every link outside of it. Writes into `into`,
 * so that a layout frame allocates no arrays.
 */
export const linkSegments = (
    links: readonly VisualLink[],
    view: View,
    strokeWidth: number,
    area?: Rect,
    into: LinkSegments = emptySegments()
): LinkSegments => {
    const { lines } = into;
    lines.length = links.length;
    if (into.ends.length !== links.length * 4) {
        into.ends = new Float64Array(links.length * 4);
    }
    const { ends } = into;
    links.forEach((link, index) => {
        // The line lies between the centres of its nodes, so they tell whether it is outside.
        const coordinates = area && outside(link, area) ? undefined : linkCoordinates(link, view);
        if (!coordinates) {
            lines[index] = '';
            ends.fill(Number.NaN, index * 4, index * 4 + 4);
            return;
        }
        const { x1, y1, x2, y2 } = coordinates;
        lines[index] =
            `M${formatRounded(x1)},${formatRounded(y1)}L${formatRounded(x2)},${formatRounded(y2)}`;
        ends[index * 4] = x1;
        ends[index * 4 + 1] = y1;
        ends[index * 4 + 2] = x2;
        ends[index * 4 + 3] = y2;
    });
    headSegments(strokeWidth, into);
    return into;
};

/** Only the arrow heads anew, for another stroke width. */
export const headSegments = (strokeWidth: number, into: LinkSegments): void => {
    const unit = (arrowMarker.size * strokeWidth) / arrowMarker.viewBoxSize;
    const tip = (arrowMarker.viewBoxSize - arrowMarker.refX) * unit;
    const back = arrowMarker.refX * unit;
    const half = (arrowMarker.viewBoxSize / 2) * unit;
    const { heads, ends } = into;
    heads.length = ends.length / 4;
    for (let index = 0; index < heads.length; index++) {
        const x1 = ends[index * 4] as number;
        const y1 = ends[index * 4 + 1] as number;
        const x2 = ends[index * 4 + 2] as number;
        const y2 = ends[index * 4 + 3] as number;
        const length = Math.hypot(x2 - x1, y2 - y1);
        // NaN (left out) or 0.
        if (!length) {
            heads[index] = '';
            continue;
        }
        const dx = (x2 - x1) / length;
        const dy = (y2 - y1) / length;
        const baseX = x2 - dx * back;
        const baseY = y2 - dy * back;
        heads[index] =
            `M${formatRounded(baseX - dy * half)},${formatRounded(baseY + dx * half)}` +
            `L${formatRounded(x2 + dx * tip)},${formatRounded(y2 + dy * tip)}` +
            `L${formatRounded(baseX + dy * half)},${formatRounded(baseY - dx * half)}Z`;
    }
};

/** The three paths of a bundle: solid lines, dashed lines and all arrow heads. */
export const bundlePaths = (
    bundle: LinkBundle,
    { lines, heads }: LinkSegments
): [string, string, string] => {
    let solid = '';
    let dashed = '';
    let arrows = '';
    for (const index of bundle.solid) {
        solid += lines[index] ?? '';
        arrows += heads[index] ?? '';
    }
    for (const index of bundle.dashed) {
        dashed += lines[index] ?? '';
        arrows += heads[index] ?? '';
    }
    return [solid, dashed, arrows];
};
