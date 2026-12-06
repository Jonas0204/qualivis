// Prepares a graph for drawing.
import type { Graph, Link, Unit } from '../model/analysis';
import { computeClusters } from './cluster';
import { getNodeIcons, type VisualIcon } from './icons';
import { nodeSize, type VisualOptions } from './nodeVisuals';
import { type ReactConstraint, reactConstraints } from './reactConstraints';

/**
 * A node as the graph draws it: the unit it shows, its size and icons, its cluster and the
 * position the layout writes. What the unit is stays in `unit`.
 */
export type VisualNode = {
    id: string;
    unit: Unit;
    /** Diameter; width and height are the same. */
    width: number;
    height: number;
    icons: VisualIcon[];
    cluster?: number;
    x?: number;
    y?: number;
    vx?: number;
    vy?: number;
    fx?: number | null;
    fy?: number | null;
    index?: number;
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

/** Link ends become node objects for the layout; links to unknown nodes are left out. */
const resolveLinks = (links: readonly Link[], nodes: readonly VisualNode[]): VisualLink[] => {
    // The first node of an id wins.
    const byId = new Map<string, VisualNode>();
    for (const node of nodes) {
        if (!byId.has(node.id)) {
            byId.set(node.id, node);
        }
    }
    return links.flatMap(link => {
        const source = byId.get(link.source);
        const target = byId.get(link.target);
        // d3 would throw "node not found" for such a link. The fixtures have none.
        return source && target ? [{ ...link, source, target }] : [];
    });
};

const toVisualNode = (unit: Unit, options: VisualOptions): VisualNode => {
    const size = nodeSize(unit, options);
    return { id: unit.id, unit, width: size, height: size, icons: getNodeIcons(unit) };
};

/**
 * Everything the graph view draws for one graph: nodes with size, icons and (only in the
 * component view) Louvain cluster, links between those nodes and the React constraints of the
 * component view. New objects for every call, because the layout writes positions into them; the
 * units stay unchanged.
 */
export const buildViewModel = (graph: Graph, options: VisualOptions): ViewModel => {
    const nodes = graph.nodes.map(unit => toVisualNode(unit, options));
    const links = resolveLinks(graph.links, nodes);

    if (options.view !== 'component') {
        return { nodes, links, hasCluster: false, constraints: [] };
    }

    const { clusters, hasCluster } = computeClusters(nodes, links);
    for (const node of nodes) {
        const cluster = clusters[node.id];
        if (typeof cluster === 'number') {
            node.cluster = cluster;
        }
    }

    return { nodes, links, hasCluster, constraints: reactConstraints(nodes) };
};
