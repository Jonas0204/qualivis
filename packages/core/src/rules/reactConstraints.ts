import { reactMethods } from '../model/specialMethods';

/** Flow rule of the layout: node `left` stays left of node `right`. */
export type ReactConstraint = { left: number; right: number };

/**
 * Orders the React methods of a component view from left to right in the order of `reactMethods`
 * (lifecycle order, render last). `left` and `right` are indexes into `nodes`.
 */
export const reactConstraints = (nodes: readonly { id: string }[]): ReactConstraint[] => {
    const nodeIndexes: number[] = [];
    for (const methodName of reactMethods) {
        const nodeIndex = nodes.findIndex(node => node.id === methodName);
        if (nodeIndex >= 0) {
            nodeIndexes.push(nodeIndex);
        }
    }

    return nodeIndexes.flatMap((left, i) => {
        const right = nodeIndexes[i + 1];
        return right === undefined ? [] : [{ left, right }];
    });
};
