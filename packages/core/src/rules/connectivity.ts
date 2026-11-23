// Port of the fading rules of GraphComponent.createFading (legacy graph.component.ts:733-804) and of
// removeNode (1050-1056).
import type { Graph } from '../model/graph';

/** The ends of a link; the legacy app compared the node objects, the ids are unique in a graph. */
export type LinkEnds = { source: { id: string }; target: { id: string } };

/** Ids of the nodes connected to a node, each once. */
export type Connections = { incoming: string[]; outgoing: string[]; indirect: string[] };

/** The nodes reached from `outgoing` along outgoing links, without `nodeId` and `outgoing`. */
const reachedFrom = (
    nodeId: string,
    outgoing: ReadonlySet<string>,
    links: readonly LinkEnds[]
): string[] => {
    const targets = new Map<string, string[]>();
    for (const { source, target } of links) {
        const list = targets.get(source.id);
        if (list) {
            list.push(target.id);
        } else {
            targets.set(source.id, [target.id]);
        }
    }
    const found = new Set([nodeId, ...outgoing]);
    const queue = [...outgoing];
    // The queue grows while it is read: breadth-first.
    for (const id of queue) {
        for (const target of targets.get(id) ?? []) {
            if (!found.has(target)) {
                found.add(target);
                queue.push(target);
            }
        }
    }
    return queue.slice(outgoing.size);
};

/**
 * Nodes linked to `nodeId`: sources of its incoming links, targets of its outgoing links and, with
 * `indirect`, every node reached from the outgoing ones along outgoing links (breadth-first,
 * without `nodeId` and without the outgoing nodes). The legacy lists could hold a node twice; only
 * membership counts, so here each id is listed once.
 */
export const connectedNodes = (
    nodeId: string,
    links: readonly LinkEnds[],
    { indirect }: { indirect: boolean }
): Connections => {
    const incoming = new Set<string>();
    const outgoing = new Set<string>();
    for (const { source, target } of links) {
        if (target.id === nodeId) {
            incoming.add(source.id);
        }
        if (source.id === nodeId) {
            outgoing.add(target.id);
        }
    }
    return {
        incoming: [...incoming],
        outgoing: [...outgoing],
        indirect: indirect ? reachedFrom(nodeId, outgoing, links) : [],
    };
};

/**
 * Whether a link stays visible while the graph is faded to `focusId`: it touches the focus, or both
 * ends lie in the outgoing or indirect nodes of the focus.
 */
export const isLinkHighlighted = (
    link: LinkEnds,
    focusId: string,
    outgoingAndIndirect: ReadonlySet<string>
): boolean =>
    link.source.id === focusId ||
    link.target.id === focusId ||
    (outgoingAndIndirect.has(link.source.id) && outgoingAndIndirect.has(link.target.id));

/** The graph without the nodes and their links (Ctrl+click, legacy removeNode). */
export const withoutNodes = (graph: Graph, nodeIds: readonly string[]): Graph => {
    if (nodeIds.length === 0) {
        return graph;
    }
    const removed = new Set(nodeIds);
    return {
        nodes: graph.nodes.filter(node => !removed.has(node.id)),
        links: graph.links.filter(link => !removed.has(link.source) && !removed.has(link.target)),
    };
};
