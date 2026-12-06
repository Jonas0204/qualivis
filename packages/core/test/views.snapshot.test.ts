// The view models of the app view and of every component view against the snapshots in
// testdata/snapshots: size, warnings, clusters, icons, preview circles and links of each node.
// If a change is intended, update the files with `pnpm test:update`.
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import {
    analyzeProject,
    buildViewModel,
    type Graph,
    graphSettings,
    previewCircles,
    previewDots,
    type View,
    type ViewModel,
    type VisualNode,
} from '../src/index';
import { loadFixture, snapshotPath, toSnapshotJson } from './loadFixture';

const fixtures = ['mini', 'realworld'] as const;

/** The description of an icon as plain text, with the link as "(see href)". */
const iconText = ({ text, link }: VisualNode['icons'][number]['description']) =>
    link ? `${text} (see ${link.href})` : text;

const functions = (node: VisualNode) => (node.unit.type === 'component' ? node.unit.functions : []);

const describeView = (graph: Graph, view: View) => {
    const model: ViewModel = buildViewModel(graph, {
        view,
        sizeMetric: graphSettings.defaultSizeMetric,
    });
    return {
        hasCluster: model.hasCluster,
        nodes: model.nodes.map(node => ({
            id: node.id,
            width: node.width,
            height: node.height,
            cluster: node.cluster ?? null,
            icons: (node.icons ?? []).map(icon => ({
                icon: icon.icon,
                class: icon.class,
                text: iconText(icon.description),
            })),
            ...(view === 'app' && {
                previews: previewCircles(node.width, functions(node)).map(circle => ({
                    id: circle.id,
                    class: circle.className,
                    hidden: circle.hidden,
                    cx: circle.cx,
                    cy: circle.cy,
                })),
                dots: previewDots(node.width, functions(node)) ?? null,
            }),
        })),
        links: model.links.map(link => [link.source.id, link.target.id, !!link.inherits]),
    };
};

describe.each(fixtures)('view snapshot: %s', fixture => {
    // The view model logs nodes without a report; keep the test output clean.
    beforeAll(() => {
        vi.spyOn(console, 'error').mockImplementation(() => {});
    });
    afterAll(() => {
        vi.restoreAllMocks();
    });

    it('gives the same app view and component views', async () => {
        const result = analyzeProject(loadFixture(fixture));
        const components = [...result.components.values()].flatMap(({ id, graph }) =>
            graph?.nodes.length ? [[id, describeView(graph, 'component')]] : []
        );

        await expect(
            toSnapshotJson({
                app: describeView(result.appGraph, 'app'),
                components: Object.fromEntries(components),
            })
        ).toMatchFileSnapshot(snapshotPath(fixture, 'views.json'));
    });
});
