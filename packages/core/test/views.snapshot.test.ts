// The view models of the app view and of every component view against the snapshots in
// testdata/snapshots: size, warnings, clusters, icons, preview circles and links of each node.
// If a change is intended, update the files with `pnpm test:update`.
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import {
    analyzeProject,
    buildViewModel,
    defaultSettings,
    type Graph,
    graphSettings,
    previewCircles,
    previewDots,
    type View,
    type ViewModel,
} from '../src/index';
import { describeIconText } from '../src/rules/icons';
import { loadFixture, snapshotPath, toSnapshotJson } from './loadFixture';

const fixtures = ['mini', 'realworld'] as const;

const describeView = (graph: Graph, view: View) => {
    const model: ViewModel = buildViewModel(graph, {
        view,
        sizeMetric: graphSettings.defaultSizeMetric,
        nodeSizesBasedOnMetrics: defaultSettings.nodeSizesBasedOnMetrics,
    });
    return {
        hasCluster: model.hasCluster,
        nodes: model.nodes.map(node => ({
            id: node.id,
            width: node.width,
            height: node.height,
            warn: node.warn,
            error: node.error,
            cluster: node.cluster ?? null,
            icons: (node.icons ?? []).map(icon => ({
                icon: icon.icon,
                class: icon.class,
                text: describeIconText(icon.description),
            })),
            ...(view === 'app' && {
                previews: previewCircles(node.width, node.functions ?? []).map(circle => ({
                    id: circle.id,
                    class: circle.className,
                    hidden: circle.hidden,
                    cx: circle.cx,
                    cy: circle.cy,
                })),
                dots: previewDots(node.width, node.functions ?? []) ?? null,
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
        const components = Object.entries(result.fileMap).flatMap(([fileName, file]) =>
            Object.entries(file.components ?? {}).flatMap(([name, component]) =>
                component.graph?.nodes.length
                    ? [[`${fileName}#${name}`, describeView(component.graph, 'component')]]
                    : []
            )
        );

        await expect(
            toSnapshotJson({
                app: describeView(result.appGraph, 'app'),
                components: Object.fromEntries(components),
            })
        ).toMatchFileSnapshot(snapshotPath(fixture, 'views.json'));
    });
});
