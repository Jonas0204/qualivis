import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { analyzeProject } from '../../src/index';
import { loadFixture } from '../golden/loadFixture';

// The numbers of testdata/fixtures/medium.NOTES.md, which come from the plan of the generator, not
// from the analysis. `large` would take about 30 s.
describe('analysis of a project with several hundred components', () => {
    beforeEach(() => {
        vi.spyOn(console, 'error').mockImplementation(() => {});
    });
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('finds the components and links of the medium fixture, without console errors', () => {
        const { appGraph } = analyzeProject(loadFixture('medium'));
        const kinds = appGraph.nodes.map(node => node.kind);

        expect(kinds.filter(kind => kind === 'FunctionComponent')).toHaveLength(621);
        expect(kinds.filter(kind => kind === 'ClassComponent')).toHaveLength(29);
        expect(appGraph.nodes).toHaveLength(650);
        expect(appGraph.links).toHaveLength(2278);
        expect(console.error).not.toHaveBeenCalled();
    }, 60_000);
});
