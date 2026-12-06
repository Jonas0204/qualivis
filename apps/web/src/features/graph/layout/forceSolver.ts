import { graphSettings, type ReactConstraint } from '@qualivis/core';
import {
    forceCenter,
    forceCollide,
    forceLink,
    forceManyBody,
    forceSimulation,
    type Simulation,
} from 'd3-force';
import { createFlowRules } from './flow';
import { forceGridCollide } from './gridCollide';
import type { LayoutLink, LayoutNode, LayoutSolver } from './types';

export type ForceSolverOptions = {
    nodes: LayoutNode[];
    links: LayoutLink[];
    /** Size of the graph area; the layout centres the nodes in it. */
    width: number;
    height: number;
    /**
     * The order of the React methods in a component view for the flow rules (flow.ts); core
     * `reactConstraints`, empty in the app view.
     */
    constraints: readonly ReactConstraint[];
    /** The collision force with a grid (gridCollide.ts) instead of d3's: for large graphs. */
    gridCollide?: boolean;
};

/**
 * Takes the speed that all free nodes have in common along y out of the flow layout. The link
 * force of d3 moves the end with fewer links more, so the two pulls of a link do not cancel out.
 * In the flow layout every link points down and is stretched, and targets tend to have more links
 * than sources (shared components), so in sum the links push the whole graph down, the more the
 * hotter the layout is: the graph sank while a node was held, and rose again afterwards.
 */
const forceNoDrift = (nodes: readonly LayoutNode[]) => () => {
    let sum = 0;
    let count = 0;
    for (const node of nodes) {
        if (node.fy == null) {
            sum += node.vy ?? 0;
            count++;
        }
    }
    if (count === 0) {
        return;
    }
    const drift = sum / count;
    for (const node of nodes) {
        if (node.fy == null) {
            node.vy = (node.vy ?? 0) - drift;
        }
    }
};

/**
 * The d3 force simulation with its parameters.
 * It starts running at once.
 */
export const createForceSimulation = ({
    nodes,
    links,
    width,
    height,
    gridCollide = false,
}: ForceSolverOptions): Simulation<LayoutNode, LayoutLink> => {
    // Half of minChargeForce: weaker repulsion, so the flow layout is more compact.
    const charge = graphSettings.minChargeForce / 2;
    const collisionRadius = (node: LayoutNode) => (node.width / 2) * 1.2;

    const simulation = forceSimulation(nodes)
        // The links already hold node objects (generateLinkReferences), so no .id() accessor.
        .force(
            'link',
            forceLink<LayoutNode, LayoutLink>(links).distance(graphSettings.linkDistance)
        )
        .force('charge', forceManyBody<LayoutNode>().strength(charge))
        .force('center', forceCenter(width / 2, height / 2))
        .force(
            'collide',
            gridCollide
                ? forceGridCollide(collisionRadius)
                : forceCollide<LayoutNode>().radius(collisionRadius)
        );
    // After the other forces, so that it takes out what they added in this tick.
    return simulation.force('drift', forceNoDrift(nodes));
};

/**
 * The force layout with dragging; the flow rules correct the positions after every tick. "At
 * rest" is d3's alpha below its minimum. A dragged node is free again when the pointer lets go.
 */
export const createForceSolver = (options: ForceSolverOptions): LayoutSolver => {
    const simulation = createForceSimulation(options).stop();
    const applyRules = createFlowRules(
        options.nodes,
        options.links,
        options.constraints,
        graphSettings.nodeGap
    );
    let holding = false;

    return {
        tick: () => {
            simulation.tick();
            applyRules();
        },
        atRest: () => simulation.alpha() < simulation.alphaMin(),
        // There is no start event: the simulation reheats on the first move.
        hold: (node, x, y) => {
            if (!holding) {
                simulation.alphaTarget(graphSettings.dragAlphaTarget);
                holding = true;
            }
            node.fx = x;
            node.fy = y;
        },
        release: node => {
            simulation.alphaTarget(0);
            node.fx = null;
            node.fy = null;
            holding = false;
        },
        // Alpha 0, as after a normal end, so that dragging heats the simulation up the same way.
        freeze: () => {
            simulation.alpha(0);
        },
    };
};
