import { graphSettings, type View, type VisualLink } from '@qualivis/core';
import {
    type CSSProperties,
    memo,
    type Ref,
    useCallback,
    useImperativeHandle,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import { countEvent } from '../../../lib/perfStats';
import type { Bounds } from '../zoom/zoomMath';
import { bundleLinks, type LinkBundle, linkPathData } from './linkPaths';
import { fadeTransition, type GraphFade } from './useFade';

/** Moves a drawn layer to the current node positions; with `area`, only what lies inside it. */
export type PositionWriter = (area?: Bounds) => void;

type GraphLinksProps = {
    links: readonly VisualLink[];
    view: View;
    /** Undefined while nothing is faded. */
    fade?: GraphFade<VisualLink>;
    /** Width of the lines as set by zooming; the arrow heads are that many times larger. */
    strokeWidth: number;
    writerRef?: Ref<PositionWriter>;
};

const styles = {
    layer: {
        stroke: graphSettings.linkColor,
        strokeOpacity: graphSettings.linkOpacity,
        // Set on the zoom group (GraphCanvas); the lines inherit it.
        strokeWidth: `var(--qv-link-stroke-width, ${graphSettings.linkStrokeWidth})`,
        fill: 'none',
    },
    bundle: { transition: fadeTransition },
    faded: { transition: fadeTransition, opacity: graphSettings.fadeOpacity },
} satisfies Record<string, CSSProperties>;

const groups = ['kept', 'rest'] as const;
const kinds = ['solid', 'dashed', 'heads'] as const;
type Kind = (typeof kinds)[number];

const pathProps: Record<Kind, { strokeDasharray?: string; style?: CSSProperties }> = {
    solid: {},
    dashed: { strokeDasharray: '4 2' },
    // Not see-through, like the marker of the legend (GraphDefs).
    heads: { style: { fill: graphSettings.linkColor, stroke: 'none' } },
};

const bundlePaths = (
    bundle: LinkBundle,
    view: View,
    strokeWidth: number,
    area?: Bounds
): Record<Kind, string> => {
    const solid = linkPathData(bundle.solid, view, strokeWidth, area);
    const dashed = linkPathData(bundle.dashed, view, strokeWidth, area);
    return { solid: solid.lines, dashed: dashed.lines, heads: solid.heads + dashed.heads };
};

/**
 * The links that stay opaque while faded. After the fading they stay apart from the others, so
 * that those ease back instead of jumping; only new links end the split.
 */
const useFadeSplit = (links: readonly VisualLink[], fade?: GraphFade<VisualLink>) => {
    const [last, setLast] = useState<{
        links: readonly VisualLink[];
        opaque: ReadonlySet<VisualLink>;
    }>();
    if (fade && (last?.opaque !== fade.opaqueLinks || last.links !== links)) {
        setLast({ links, opaque: fade.opaqueLinks });
    }
    return fade?.opaqueLinks ?? (last?.links === links ? last.opaque : undefined);
};

/**
 * The links of the graph as six paths instead of one element per link, so that the browser lays
 * out and paints a few elements instead of thousands (P08-S09): two groups, the kept links and the
 * faded ones, each with a path of solid lines, of dashed lines and of arrow heads. Lines of one
 * path do not darken where they cross. React draws the paths empty; the writer fills them when the
 * links, their fading, the view or the line width change, and in every layout frame (GraphCanvas).
 */
export const GraphLinks = memo(({ links, view, fade, strokeWidth, writerRef }: GraphLinksProps) => {
    countEvent('render.GraphLinks');
    const opaque = useFadeSplit(links, fade);
    const bundles = useMemo(() => bundleLinks(links, opaque), [links, opaque]);
    const paths = useRef<Partial<Record<string, SVGPathElement | null>>>({});

    const write = useCallback<PositionWriter>(
        area => {
            for (const group of groups) {
                const data = bundlePaths(bundles[group], view, strokeWidth, area);
                for (const kind of kinds) {
                    paths.current[`${group}.${kind}`]?.setAttribute('d', data[kind]);
                }
            }
        },
        [bundles, view, strokeWidth]
    );
    useLayoutEffect(() => write(), [write]);
    useImperativeHandle(writerRef, () => write, [write]);

    return (
        <g className="links" style={styles.layer}>
            {groups.map(group => (
                <g key={group} style={group === 'rest' && fade ? styles.faded : styles.bundle}>
                    {kinds.map(kind => (
                        <path
                            key={kind}
                            ref={element => {
                                paths.current[`${group}.${kind}`] = element;
                            }}
                            {...pathProps[kind]}
                        />
                    ))}
                </g>
            ))}
        </g>
    );
});
