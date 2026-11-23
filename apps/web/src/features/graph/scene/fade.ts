import { connectedNodes, graphSettings, isLinkHighlighted, type LinkEnds } from '@qualivis/core';
import { timed } from '../../../lib/perfStats';
import type { NodeFade } from './nodeWriters';

/** Fading of nodes and links; the easing is d3.easeCubicInOut, as in the legacy graph. */
export const fadeTransition = 'opacity 250ms cubic-bezier(0.65, 0, 0.35, 1)';

/** Opacity of what is faded. */
export const fadedOpacity = String(graphSettings.fadeOpacity);

/** What stays visible while the graph is faded to a node (legacy createFading, graph.component.ts:711-804); the rest fades to 10 %. */
export type GraphFade<L extends LinkEnds = LinkEnds> = NodeFade & { opaqueLinks: ReadonlySet<L> };

/** Legacy createFading (graph.component.ts:711-809): what stays visible around `focus`. */
export const fadeGraph = <L extends LinkEnds>(
    focus: string,
    links: readonly L[],
    indirect: boolean
): GraphFade<L> => {
    const connections = connectedNodes(focus, links, { indirect });
    const outgoingAndIndirect = new Set([...connections.outgoing, ...connections.indirect]);
    return {
        opaqueNodes: new Set([
            focus,
            ...connections.incoming,
            ...connections.outgoing,
            ...connections.indirect,
        ]),
        indirectNodes: new Set(connections.indirect),
        opaqueLinks: new Set(
            links.filter(link => isLinkHighlighted(link, focus, outgoingAndIndirect))
        ),
    };
};

/** Settings "fade" and "highlight indirect nodes". */
export type FadeOptions = { fade: boolean; highlightIndirectNodes: boolean };

/**
 * The fading of one layout run: a restart drew all nodes anew at full opacity in the legacy app,
 * so a new run starts without. Nothing fades without the setting "fade" or while a node is dragged
 * (legacy `dragging`); `show` writes the fade into the graph, only when it changes.
 */
export class Fading<L extends LinkEnds> {
    private readonly links: readonly L[];
    private readonly show: (fade: GraphFade<L> | undefined) => void;
    /** The node faded to, and whether its indirect nodes stay visible. */
    private focus: { nodeId: string; indirect: boolean } | undefined;
    private dragging = false;

    constructor(links: readonly L[], show: (fade: GraphFade<L> | undefined) => void) {
        this.links = links;
        this.show = show;
    }

    /** Fades the graph to the node (legacy fade(d, 0.1)). */
    fadeTo(nodeId: string, options: FadeOptions): void {
        if (!options.fade || this.dragging) {
            return;
        }
        this.fade(nodeId, options.highlightIndirectNodes);
    }

    /** Shows everything again (legacy fadeIn). */
    fadeIn(): void {
        if (this.dragging || this.focus === undefined) {
            return;
        }
        this.clear();
    }

    /** New settings: without "fade" everything shows at once, otherwise the focus fades anew. */
    configure(options: FadeOptions): void {
        if (this.focus === undefined) {
            return;
        }
        if (options.fade) {
            this.fade(this.focus.nodeId, options.highlightIndirectNodes);
        } else {
            this.clear();
        }
    }

    setDragging(dragging: boolean): void {
        this.dragging = dragging;
    }

    private fade(nodeId: string, indirect: boolean): void {
        if (this.focus?.nodeId === nodeId && this.focus.indirect === indirect) {
            return;
        }
        this.focus = { nodeId, indirect };
        this.show(timed('fade.graph', () => fadeGraph(nodeId, this.links, indirect)));
    }

    private clear(): void {
        this.focus = undefined;
        this.show(undefined);
    }
}
