// The analysis of the fixtures against the snapshots in testdata/snapshots. A change of the
// result shows up here as a diff; if it is intended, update the files with `pnpm test:update`.
import { describe, expect, it } from 'vitest';
import { analyzeProject } from '../src/index';
import { loadFixture, snapshotPath, toSnapshotJson } from './loadFixture';

const fixtures = ['mini', 'realworld'] as const;

describe.each(fixtures)('analysis snapshot: %s', fixture => {
    const result = analyzeProject(loadFixture(fixture));

    it('gives the same escomplex report', async () => {
        await expect(toSnapshotJson(result.report)).toMatchFileSnapshot(
            snapshotPath(fixture, 'report.json')
        );
    });

    it('gives the same file map (components, component graphs, reports per node)', async () => {
        await expect(toSnapshotJson(result.fileMap)).toMatchFileSnapshot(
            snapshotPath(fixture, 'filemap.json')
        );
    });

    it('gives the same app graph, node order included', async () => {
        await expect(toSnapshotJson(result.appGraph)).toMatchFileSnapshot(
            snapshotPath(fixture, 'appgraph.json')
        );
    });
});
