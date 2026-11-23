import { graphSettings, type View, type VisualLink } from '@qualivis/core';
import type { Rect } from '../../../lib/isColliding';
import { fadedOpacity } from './fade';
import {
    bundleLinks,
    bundlePaths,
    emptySegments,
    headSegments,
    type LinkBundles,
    type LinkSegments,
    linkSegments,
} from './linkPaths';

/** The groups of GraphLinks: the kept links and the ones that fade, in this order. */
const groups = ['kept', 'rest'] as const;

/**
 * Writes the links into the six paths that GraphLinks draws empty (two groups of solid lines,
 * dashed lines and arrow heads), so that the browser lays out a few elements instead of thousands
 * (P08-S09). The links that stay opaque while faded stay apart from the others after the fading,
 * so that those ease back instead of jumping; only new links end the split. A fade moves no node,
 * so it joins the path data of the last write anew instead of computing it again.
 */
export class LinkWriter {
    private layer: SVGGElement | null = null;
    private links: readonly VisualLink[] = [];
    private view: View = 'app';
    private opaque: ReadonlySet<VisualLink> | undefined;
    private bundles: LinkBundles = bundleLinks([]);
    private segments: LinkSegments = emptySegments();
    /** Whether the links that do not stay opaque are faded, and whether the layer shows it. */
    private fadeWanted = false;
    private faded = false;
    private strokeWidth: number = graphSettings.linkStrokeWidth;
    private readonly written = new Map<Element, string>();

    /**
     * The layer gets the paths of the last write. The links stay without a layer: StrictMode
     * detaches and attaches the layer of a new canvas after the run has set them (GraphScene lets
     * go of them when the run stops).
     */
    bind(layer: SVGGElement | null): void {
        this.layer = layer;
        this.written.clear();
        this.faded = false;
        this.join();
        this.showFade();
    }

    setLinks(links: readonly VisualLink[], view: View): void {
        this.links = links;
        this.view = view;
        this.opaque = undefined;
        this.bundles = bundleLinks(links);
        this.segments = emptySegments();
        this.setFaded(false);
    }

    /**
     * The links that stay visible while faded; undefined when the graph shows everything again.
     * Writes the paths at the positions of the last write.
     */
    setFade(opaque: ReadonlySet<VisualLink> | undefined): void {
        if (opaque && opaque !== this.opaque) {
            this.opaque = opaque;
            this.bundles = bundleLinks(this.links, opaque);
            this.join();
        }
        this.setFaded(opaque !== undefined);
    }

    /** Line width as set by zooming; the arrow heads are that many times larger. */
    setStrokeWidth(width: number): void {
        this.strokeWidth = width;
    }

    /** Only the arrow heads anew, where the lines were written last. */
    writeHeads(): void {
        headSegments(this.strokeWidth, this.segments);
        this.join();
    }

    /** The paths at the current node positions; with `area`, only the links inside it. */
    write(area?: Rect): void {
        linkSegments(this.links, this.view, this.strokeWidth, area, this.segments);
        this.join();
    }

    private join(): void {
        groups.forEach((name, index) => {
            const paths = this.layer?.children[index]?.children;
            if (!paths) {
                return;
            }
            bundlePaths(this.bundles[name], this.segments).forEach((data, kind) => {
                const path = paths[kind];
                if (path && this.written.get(path) !== data) {
                    path.setAttribute('d', data);
                    this.written.set(path, data);
                }
            });
        });
    }

    private setFaded(faded: boolean): void {
        this.fadeWanted = faded;
        this.showFade();
    }

    private showFade(): void {
        const rest = this.layer?.children[1];
        if (this.fadeWanted === this.faded || !(rest instanceof SVGElement)) {
            return;
        }
        rest.style.opacity = this.fadeWanted ? fadedOpacity : '';
        this.faded = this.fadeWanted;
    }
}
