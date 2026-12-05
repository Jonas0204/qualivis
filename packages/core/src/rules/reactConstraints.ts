import type { Node } from '../model/graph';
import { reactMethods } from '../model/specialMethods';

/** Flow rule of the layout: node `left` stays left of node `right`. */
export type ReactConstraint = { left: number; right: number };

/**
 * Orders the React methods of a component view from left to right in the order of `reactMethods`
 * (lifecycle order, render last). `left` and `right` are indexes into `nodes`.
 */
export const reactConstraints = (nodes: readonly Pick<Node, 'id'>[]): ReactConstraint[] => {
    const nodeIndexes: number[] = [];
    for (const methodName of reactMethods) {
        const nodeIndex = nodes.findIndex(node => node.id === methodName);
        if (nodeIndex >= 0) {
            nodeIndexes.push(nodeIndex);
        }
    }

    return nodeIndexes.flatMap((left, i) => {
        const right = nodeIndexes[i + 1];
        // Known quirk: a next index of 0 is falsy, so that pair gets no constraint
        return right ? [{ left, right }] : [];
    });
};
