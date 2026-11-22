import { describe, expect, it } from 'vitest';
import { sizeMetricOptions } from '../useSizeMetric';

describe('sizeMetricOptions', () => {
    it('offers all 7 metrics in the app view and none of the component-only ones in the component view', () => {
        expect(sizeMetricOptions('app').map(option => option.label)).toEqual([
            'Lines of Code',
            'Lines of JSX Code',
            'Maximum JSX nesting',
            'Cyclomatic Complexity',
            'Halstead Difficulty',
            'Halstead Bugs',
            'Parameter Count',
        ]);
        expect(sizeMetricOptions('component').map(option => option.value)).toEqual(
            sizeMetricOptions('app')
                .map(option => option.value)
                .filter(value => value !== 'sloc.jsx' && value !== 'maxJsxNesting')
        );
    });
});
