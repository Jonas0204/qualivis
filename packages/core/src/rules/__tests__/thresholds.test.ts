import { describe, expect, it } from 'vitest';
import { resolveThreshold, thresholdLevel } from '../thresholds';

describe('resolveThreshold', () => {
    it('uses the custom threshold for inner functions named render', () => {
        expect(resolveThreshold('loc', { type: 'innerFunction', label: 'render' })).toBe(60);
    });

    it('falls back to the threshold of the unit type', () => {
        expect(resolveThreshold('loc', { type: 'innerFunction', label: 'foo' })).toBe(40);
        expect(resolveThreshold('loc', { type: 'component', label: 'render' })).toBe(200);
    });

    it('returns undefined when the metric has no threshold for the unit type', () => {
        expect(resolveThreshold('jsxLoc', { type: 'innerFunction', label: 'x' })).toBeUndefined();
    });
});

describe('thresholdLevel', () => {
    it('is error from the threshold on and warn from 80 % of it', () => {
        expect(thresholdLevel(100, 100)).toBe('error');
        expect(thresholdLevel(150, 100)).toBe('error');
        expect(thresholdLevel(80, 100)).toBe('warn');
        expect(thresholdLevel(99.9, 100)).toBe('warn');
        expect(thresholdLevel(79.9, 100)).toBe('ok');
    });

    it('is ok for NaN', () => {
        expect(thresholdLevel(Number.NaN, 100)).toBe('ok');
    });
});
