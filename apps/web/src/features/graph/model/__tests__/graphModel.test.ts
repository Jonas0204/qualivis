import { analyzeProject, graphSettings } from '@qualivis/core';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { selectViewGraph, type ViewGraph } from '../../../../state/selectViewGraph';
import { loadFixture } from '../../../../test/fixtures';
import type { SavedViews } from '../../savedViews';
import { type GraphModelState, graphModel, initialGraphModel } from '../graphModel';

let app: ViewGraph;
let component: ViewGraph;

beforeAll(() => {
    // The legacy rules log clusters and nodes without a report (K5).
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const result = analyzeProject(loadFixture('mini'));
    app = selectViewGraph(result, undefined) as ViewGraph;
    component = selectViewGraph(result, '/mini/src/App.js#App') as ViewGraph;
    vi.restoreAllMocks();
});

const show = (state: GraphModelState, viewGraph: ViewGraph, saved: SavedViews = new WeakMap()) =>
    graphModel(state, { type: 'show', viewGraph, nodeSizesBasedOnMetrics: true, saved });

/** The model after a layout: every node somewhere. */
const laidOut = (state: GraphModelState) => {
    state.shown?.model.nodes.forEach((node, index) => {
        node.x = index * 10;
        node.y = -index;
    });
    return state;
};

const positions = (state: GraphModelState) =>
    Object.fromEntries(state.shown?.model.nodes.map(node => [node.id, [node.x, node.y]]) ?? []);

describe('graphModel', () => {
    it('shows a copy of the graph, laid out from scratch', () => {
        const state = show(initialGraphModel, app);

        expect(state).toMatchObject({
            sizeMetric: graphSettings.defaultSizeMetric,
            shown: { viewGraph: app, removedIds: [], restored: undefined },
        });
        expect(state.shown?.model.nodes.every(node => node.x === undefined)).toBe(true);
        expect(app.graph.nodes.every(node => !('x' in node))).toBe(true);
    });

    it('shows a view again with its positions when the nodes and their sizes fit (A22)', () => {
        const before = laidOut(show(initialGraphModel, app));
        const nodes = before.shown?.model.nodes ?? [];
        const saved: SavedViews = new WeakMap([
            [
                app.graph,
                {
                    positions: new Map(nodes.map(node => [node.id, node])),
                    running: false,
                    transform: { k: 2, x: 0, y: 0 },
                    zoomStyle: {},
                    sizeMetric: graphSettings.defaultSizeMetric,
                    nodeSizesBasedOnMetrics: true,
                },
            ],
        ]);

        const again = show(before, app, saved);
        expect(again.shown?.restored).toBe(saved.get(app.graph));
        expect(positions(again)).toEqual(positions(before));

        const otherSizes = graphModel(before, {
            type: 'show',
            viewGraph: app,
            nodeSizesBasedOnMetrics: false,
            saved,
        });
        expect(otherSizes.shown?.restored).toBeUndefined();
    });

    it('resets a component-only metric for the component view and keeps it on clear (N11)', () => {
        const jsx = graphModel(show(initialGraphModel, app), {
            type: 'sizeBy',
            metric: 'sloc.jsx',
        });

        expect(graphModel(jsx, { type: 'clear' })).toEqual({
            sizeMetric: 'sloc.jsx',
            shown: undefined,
        });
        expect(show(jsx, component).sizeMetric).toBe(graphSettings.defaultSizeMetric);
        expect(graphModel(initialGraphModel, { type: 'sizeBy', metric: 'cyclomatic' })).toEqual({
            sizeMetric: 'cyclomatic',
            shown: undefined,
        });
    });

    it('removes nodes from this graph only and goes on from the positions (G5)', () => {
        const before = laidOut(show(initialGraphModel, app));
        const [first, second] = before.shown?.model.nodes ?? [];

        const removed = graphModel(
            graphModel(before, { type: 'remove', nodeId: first?.id ?? '' }),
            {
                type: 'remove',
                nodeId: second?.id ?? '',
            }
        );
        expect(removed.shown?.removedIds).toEqual([first?.id, second?.id]);
        const { [first?.id ?? '']: _, [second?.id ?? '']: __, ...kept } = positions(before);
        expect(positions(removed)).toEqual(kept);

        // A restart for another metric keeps the removal; another graph shows all nodes.
        const resized = graphModel(removed, { type: 'sizeBy', metric: 'cyclomatic' });
        expect(resized.shown?.removedIds).toHaveLength(2);
        expect(positions(resized)).toEqual(kept);
        expect(show(show(resized, component), app).shown?.removedIds).toEqual([]);
    });
});
