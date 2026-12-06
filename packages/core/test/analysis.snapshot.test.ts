// The analysis of the fixtures against the snapshots in testdata/snapshots. A change of the
// result shows up here as a diff; if it is intended, update the files with `pnpm test:update`.
import { describe, expect, it } from 'vitest';
import { analyzeWithReport } from '../src/analysis/analyzeProject';
import { loadFixture, snapshotPath, toSnapshotJson } from './loadFixture';

const fixtures = ['mini', 'realworld'] as const;

describe.each(fixtures)('analysis snapshot: %s', fixture => {
    const { result, report } = analyzeWithReport(loadFixture(fixture));

    // The whole escomplex report, also the metrics the app does not get.
    it('gives the same escomplex report', async () => {
        await expect(toSnapshotJson(report)).toMatchFileSnapshot(
            snapshotPath(fixture, 'report.json')
        );
    });

    it('gives the same components with their graphs and metrics', async () => {
        const components = [...result.components.values()].map(({ unit, graph, ...rest }) => ({
            ...rest,
            unit: { ...unit, functions: unit.functions.map(fn => fn.id) },
            graph,
        }));
        await expect(toSnapshotJson(components)).toMatchFileSnapshot(
            snapshotPath(fixture, 'components.json')
        );
    });

    it('gives the same app graph, node order included', async () => {
        const { nodes, links } = result.appGraph;
        await expect(
            toSnapshotJson({ nodes: nodes.map(node => node.id), links })
        ).toMatchFileSnapshot(snapshotPath(fixture, 'appgraph.json'));
    });
});
