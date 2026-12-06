import { connectedNodes, graphSettings, isLinkHighlighted, type LinkEnds } from '@qualivis/core';
import { timed } from '../../../lib/perfStats';
import type { NodeFade } from './nodeWriters';

/** Fading of nodes and links; the easing is d3.easeCubicInOut. */
export const fadeTransition = 'opacity 250ms cubic-bezier(0.65, 0, 0.35, 1)';

/** Opacity of what is faded. */
export const fadedOpacity = String(graphSettings.fadeOpacity);

/** What stays visible while the graph is faded to a node; the rest fades to 10 %. */
export type GraphFade<L extends LinkEnds = LinkEnds> = NodeFade & { opaqueLinks: ReadonlySet<L> };

/** What stays visible around `focus`. */
export const fadeGraph = <L extends LinkEnds>(focus: string, links: readonly L[]): GraphFade<L> => {
    const connections = connectedNodes(focus, links);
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

/**
 * The fading of one layout run: a new run starts without. Nothing fades while a node is dragged;
 * `show` writes the fade into the graph, only when it changes.
 */
export class Fading<L extends LinkEnds> {
    private readonly links: readonly L[];
    private readonly show: (fade: GraphFade<L> | undefined) => void;
    /** The node faded to. */
    private focus: string | undefined;
    private dragging = false;

    constructor(links: readonly L[], show: (fade: GraphFade<L> | undefined) => void) {
        this.links = links;
        this.show = show;
    }

    /** Fades the graph to the node. */
    fadeTo(nodeId: string): void {
        if (this.dragging || this.focus === nodeId) {
            return;
        }
        this.focus = nodeId;
        this.show(timed('fade.graph', () => fadeGraph(nodeId, this.links)));
    }

    /** Shows everything again. */
    fadeIn(): void {
        if (this.dragging || this.focus === undefined) {
            return;
        }
        this.focus = undefined;
        this.show(undefined);
    }

    setDragging(dragging: boolean): void {
        this.dragging = dragging;
    }
}
