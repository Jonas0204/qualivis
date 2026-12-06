import { describe, expect, it } from 'vitest';
import { contains, isColliding, lerp, type Rect } from '../geometry';

const rect = (x: number, y: number, width = 10, height = 10): Rect => ({ x, y, width, height });

describe('isColliding', () => {
    it('is true for overlapping rectangles, in both orders', () => {
        expect(isColliding(rect(0, 0), rect(5, 5))).toBe(true);
        expect(isColliding(rect(5, 5), rect(0, 0))).toBe(true);
    });

    it('is true when one rectangle lies inside the other', () => {
        expect(isColliding(rect(0, 0, 100, 100), rect(40, 40))).toBe(true);
    });

    it('is false for rectangles that only touch', () => {
        expect(isColliding(rect(0, 0), rect(10, 0))).toBe(false);
        expect(isColliding(rect(0, 0), rect(0, 10))).toBe(false);
    });

    it('is false when the rectangles overlap on one axis only', () => {
        expect(isColliding(rect(0, 0), rect(5, 20))).toBe(false);
        expect(isColliding(rect(0, 0), rect(20, 5))).toBe(false);
    });

    it('is false for empty rectangles, as hidden elements measure', () => {
        expect(isColliding(rect(0, 0, 0, 0), rect(0, 0, 0, 0))).toBe(false);
    });
});

describe('contains', () => {
    it('is true for points in the area and on its border, false outside', () => {
        const area = rect(0, 0);
        expect(contains(area, 5, 5)).toBe(true);
        expect(contains(area, 0, 10)).toBe(true);
        expect(contains(area, 10.1, 5)).toBe(false);
        expect(contains(area, 5, -0.1)).toBe(false);
    });
});

describe('lerp', () => {
    it('goes from the start to the end', () => {
        expect([0, 0.25, 1].map(t => lerp(2, 6, t))).toEqual([2, 3, 6]);
    });
});
