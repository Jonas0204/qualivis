// Prepares a graph for drawing.
import type { Graph, Link, Node } from '../model/graph';
import { computeClusters } from './cluster';
import type { VisualIcon } from './icons';
import { computeNodeVisual, type VisualOptions } from './nodeVisuals';
import { type ReactConstraint, reactConstraints } from './reactConstraints';

/** A graph node with the values of the visual rules. */
export type VisualNode = Omit<Node, 'width' | 'height' | 'warn' | 'error' | 'icons' | 'cluster'> & {
    width: number;
    height: number;
    warn: boolean;
    error: boolean;
    icons?: VisualIcon[];
    cluster?: number;
};

/** A link whose ends are the node objects of the same view model. */
export type VisualLink = Omit<Link, 'source' | 'target'> & {
    source: VisualNode;
    target: VisualNode;
};

export type ViewModel = {
    nodes: VisualNode[];
    links: VisualLink[];
    hasCluster: boolean;
    constraints: ReactConstraint[];
};

/** Port of helper/generateLinkReferences.ts: link ends become node objects for the layout. */
const resolveLinks = (links: readonly Link[], nodes: readonly VisualNode[]): VisualLink[] => {
    // By id instead of a search per link end; the first node of an id wins, as with `find`.
    const byId = new Map<string, VisualNode>();
    for (const node of nodes) {
        if (!byId.has(node.id)) {
            byId.set(node.id, node);
        }
    }
    return links.flatMap(link => {
        const source = byId.get(link.source);
        const target = byId.get(link.target);

        if (!source) {
            console.error('Did not find link source in nodes:', link.source);
        }
        if (!target) {
            console.error('Did not find link target in nodes:', link.target);
        }

        // d3 would throw "node not found" for such a link, so it is left out. The fixtures have
        // none.
        return source && target ? [{ ...link, source, target }] : [];
    });
};

/**
 * Everything the graph view draws for one graph: nodes with size, warning level, icons and (only
 * in the component view) Louvain cluster, links between those nodes and the React constraints of
 * the component view. Nodes and links are copies, because the layout writes positions into them;
 * the graph itself stays unchanged. Flat copies are enough: the layout writes
 * no nested values.
 */
export const buildViewModel = (graph: Graph, options: VisualOptions): ViewModel => {
    const nodes: VisualNode[] = graph.nodes.map(node => ({
        ...node,
        ...computeNodeVisual(node, options),
    }));
    const links = resolveLinks(graph.links, nodes);

    if (options.view !== 'component') {
        return { nodes, links, hasCluster: false, constraints: [] };
    }

    const { clusters, hasCluster } = computeClusters(nodes, links);
    for (const node of nodes) {
        const cluster = clusters[node.id];
        // The nodes are fresh copies, and the links point to them, so they are changed in place.
        if (typeof cluster === 'number') {
            node.cluster = cluster;
        }
    }

    return {
        nodes,
        links,
        hasCluster,
        constraints: reactConstraints(nodes),
    };
};
