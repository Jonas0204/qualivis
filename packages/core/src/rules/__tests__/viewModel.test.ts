import { describe, expect, it, vi } from 'vitest';
import { component, fn, metrics } from '../../../test/units';
import type { Graph, Link } from '../../model/analysis';
import { computeClusters } from '../cluster';
import type { VisualOptions } from '../nodeVisuals';
import { buildViewModel } from '../viewModel';

vi.mock('../cluster', { spy: true });

const componentView: VisualOptions = { view: 'component', sizeMetric: 'loc' };
const appView: VisualOptions = { ...componentView, view: 'app' };

/** A class component with React methods and two separate pairs of helper functions. */
const componentGraph = (): Graph => ({
    nodes: [
        component('App', { kind: 'ClassComponent', metrics: metrics({ loc: 100 }) }),
        fn('render'),
        fn('constructor'),
        fn('componentDidMount'),
        fn('a'),
        fn('b'),
        fn('c'),
        fn('d'),
    ],
    links: [
        { source: 'App', target: 'render' },
        { source: 'a', target: 'b' },
        { source: 'c', target: 'd', inherits: true },
    ],
});

const appGraph = (links: Link[] = []): Graph => ({
    nodes: [
        component('/p/App.js#App', { metrics: metrics({ loc: 100 }), functions: [fn('render')] }),
        component('/p/Header.js#Header', { metrics: metrics({ loc: 50 }), extends: true }),
    ],
    links: [{ source: '/p/App.js#App', target: '/p/Header.js#Header' }, ...links],
});

const byId = <T extends { id: string }>(nodes: readonly T[], id: string): T | undefined =>
    nodes.find(node => node.id === id);

describe('buildViewModel', () => {
    it('makes new nodes that point to the units and leaves the graph unchanged', () => {
        const graph = componentGraph();
        const before = JSON.stringify(graph);

        const model = buildViewModel(graph, componentView);

        expect(JSON.stringify(graph)).toBe(before);
        expect(model.nodes.map(node => node.unit)).toEqual(graph.nodes);
        expect(model.nodes[0]?.unit).toBe(graph.nodes[0]);
        expect(model.nodes.map(node => node.id)).toEqual(graph.nodes.map(node => node.id));
    });

    it('links the node objects of the view model', () => {
        const model = buildViewModel(componentGraph(), componentView);

        expect(model.links.map(link => [link.source.id, link.target.id, link.inherits])).toEqual([
            ['App', 'render', undefined],
            ['a', 'b', undefined],
            ['c', 'd', true],
        ]);
        expect(model.links[1]?.source).toBe(byId(model.nodes, 'a'));
        expect(model.links[1]?.target).toBe(byId(model.nodes, 'b'));
    });

    it('sizes the nodes by the metric', () => {
        const model = buildViewModel(componentGraph(), componentView);
        const app = byId(model.nodes, 'App');

        // sqrt((16000 / 200) * 100 / π) for a component with 100 lines (threshold 200).
        expect(app?.width).toBeCloseTo(Math.sqrt(8000 / Math.PI), 12);
        expect(app?.height).toBe(app?.width);
    });

    it('gives each node the icons of its unit', () => {
        const model = buildViewModel(appGraph(), appView);

        expect(byId(model.nodes, '/p/App.js#App')?.icons).toEqual([]);
        expect(byId(model.nodes, '/p/Header.js#Header')?.icons.map(icon => icon.icon)).toEqual([
            'device_hub',
        ]);
    });

    it('clusters only the functions of a component view', () => {
        const model = buildViewModel(componentGraph(), componentView);
        const cluster = (id: string) => byId(model.nodes, id)?.cluster;

        expect(cluster('App')).toBeUndefined();
        expect(cluster('render')).toBeUndefined();
        expect(cluster('constructor')).toEqual(expect.any(Number));
        expect(cluster('a')).toBe(cluster('b'));
        expect(cluster('c')).toBe(cluster('d'));
        expect(cluster('a')).not.toBe(cluster('c'));
        expect(model.hasCluster).toBe(true);
    });

    it('orders the React methods of a component view', () => {
        const model = buildViewModel(componentGraph(), componentView);

        // Indexes: render 1, constructor 2, componentDidMount 3; render comes last.
        expect(model.constraints).toEqual([
            { left: 2, right: 3 },
            { left: 3, right: 1 },
        ]);
    });

    it('has no clusters or constraints in the app view', () => {
        vi.mocked(computeClusters).mockClear();
        const model = buildViewModel(appGraph(), appView);
        const app = byId(model.nodes, '/p/App.js#App');

        expect(app?.width).toBeCloseTo(Math.sqrt(8000 / Math.PI) + 14, 12);
        expect(app?.unit.type === 'component' && app.unit.functions.map(f => f.id)).toEqual([
            'render',
        ]);
        expect(model.nodes.every(node => node.cluster === undefined)).toBe(true);
        expect(model.hasCluster).toBe(false);
        expect(model.constraints).toEqual([]);
        expect(computeClusters).not.toHaveBeenCalled();
    });

    it('leaves out a link with a missing end', () => {
        const graph = appGraph([
            { source: '/p/App.js#App', target: 'missing' },
            { source: 'gone', target: '/p/Header.js#Header' },
        ]);

        expect(buildViewModel(graph, appView).links).toHaveLength(1);
    });
});
