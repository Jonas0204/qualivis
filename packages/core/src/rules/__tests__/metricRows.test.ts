import { describe, expect, it } from 'vitest';
import { component, fn, metrics } from '../../../test/units';
import { metricRows } from '../metricRows';

const values = metrics({
    loc: 170,
    logicalLoc: 80,
    jsxLoc: 70,
    jsxDepth: 3,
    cyclomatic: 24,
    halsteadDifficulty: 34.286,
    halsteadBugs: 0.373,
    params: 2,
});

describe('metricRows', () => {
    it('gives the component rows in the order of qualityMetrics with value, threshold and level', () => {
        const rows = metricRows(component('A', { metrics: values }));

        expect(rows.map(row => [row.id, row.value, row.threshold, row.level])).toEqual([
            // 170 / 200 = 0.85 ≥ 0.8 → warn
            ['loc', 170, 200, 'warn'],
            // 70 ≥ 65 → error
            ['jsxLoc', 70, 65, 'error'],
            ['jsxDepth', 3, 8, 'ok'],
            // 24 / 30 = 0.8 → warn (the warning starts at exactly 80 %)
            ['cyclomatic', 24, 30, 'warn'],
            ['halsteadDifficulty', 34.286, 50, 'ok'],
            ['halsteadBugs', 0.373, 1, 'ok'],
            ['params', 2, 20, 'ok'],
        ]);
        expect(rows[0]).toMatchObject({
            name: 'Lines of Code',
            description: 'The number of lines of code including comments.',
            ratio: 0.85,
        });
        // Not capped: the bar caps it at 100 %.
        expect(rows[1]?.ratio).toBeCloseTo(70 / 65);
    });

    it('leaves out metrics without a threshold for the unit and uses the render threshold', () => {
        const rows = metricRows(fn('render', { metrics: values }));

        // jsxLoc and jsxDepth have thresholds for components only.
        expect(rows.map(row => row.id)).toEqual([
            'loc',
            'cyclomatic',
            'halsteadDifficulty',
            'halsteadBugs',
            'params',
        ]);
        // render: 60 lines instead of 40; 170 ≥ 60 → error
        expect(rows[0]).toMatchObject({ threshold: 60, level: 'error' });
    });

    it('has no rows without metrics', () => {
        expect(metricRows(component('B', { metrics: undefined }))).toEqual([]);
    });
});
