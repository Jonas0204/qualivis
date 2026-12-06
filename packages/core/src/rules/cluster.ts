import { jLouvain } from 'jlouvain';

export type ClusterResult = { clusters: Record<string, number | undefined>; hasCluster: boolean };

/** The fields of a node the clustering reads. */
type ClusterNode = { id: string; unit: { type: 'component' | 'innerFunction' } };

/** Components and render functions do not take part in the clustering. */
const takesPart = (node: ClusterNode): boolean =>
    node.unit.type !== 'component' && node.id !== 'render';

/** jLouvain keeps its communities in an object; `constructor` would hit Object.prototype. */
const louvainId = (id: string): string => (id === 'constructor' ? '_constructor' : id);

/**
 * Louvain clusters of the functions in a component view: `clusters[node.id]` is the cluster
 * number or undefined. `hasCluster` is computed per call. Without any link jLouvain finds
 * nothing, and there are no clusters.
 */
export const computeClusters = (
    nodes: readonly ClusterNode[],
    links: readonly { source: ClusterNode; target: ClusterNode }[]
): ClusterResult => {
    const louvainNodes = nodes
        .map(node => (takesPart(node) ? louvainId(node.id) : undefined))
        .filter((id): id is string => !!id);
    const louvainEdges = links
        .filter(link => takesPart(link.source) && takesPart(link.target))
        .map(link => ({ source: louvainId(link.source.id), target: louvainId(link.target.id) }));

    const communities = jLouvain().nodes(louvainNodes).edges(louvainEdges)();
    if (!communities) {
        return { clusters: {}, hasCluster: false };
    }

    return {
        // Object.fromEntries defines own properties, so ids like `__proto__` stay plain keys.
        clusters: Object.fromEntries(nodes.map(node => [node.id, communities[louvainId(node.id)]])),
        hasCluster: Object.values(communities).some(cluster => cluster > 0),
    };
};
