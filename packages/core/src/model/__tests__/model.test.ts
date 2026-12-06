import { describe, expect, it } from 'vitest';
import { qualityMetrics, sizeConstant, warningThreshold } from '../qualityMetrics';
import { reactMethods } from '../specialMethods';

describe('qualityMetrics', () => {
    it('lists the seven metrics in their order (drives icon and panel order)', () => {
        expect(Object.keys(qualityMetrics)).toEqual([
            'loc',
            'jsxLoc',
            'jsxDepth',
            'cyclomatic',
            'halsteadDifficulty',
            'halsteadBugs',
            'params',
        ]);
    });

    it('warns at 80 % of a threshold and sizes a node at its threshold to area 16000', () => {
        expect(warningThreshold).toBe(0.8);
        expect(sizeConstant).toBe(16000);
    });
});

describe('reactMethods', () => {
    it('orders the x-axis from constructor to render over all 16 special methods', () => {
        expect(reactMethods[0]).toBe('constructor');
        expect(reactMethods.at(-1)).toBe('render');
        expect(reactMethods).toHaveLength(16);
    });
});
