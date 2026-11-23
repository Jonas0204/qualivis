import { describe, expect, it } from 'vitest';
import { formatRounded, round } from '../round';

const expectSame = (value: number) => {
    expect(formatRounded(value), String(value)).toBe(String(round(value)));
};

describe('formatRounded', () => {
    it('gives the same text as the rounded number', () => {
        for (let hundredths = -300; hundredths <= 300; hundredths++) {
            expectSame(hundredths / 100);
        }
        for (const value of [0.005, -0.005, 0.004, -0.004, 1.005, 99.994, 99.995, -99.995, -0]) {
            expectSame(value);
        }
        // Multiples of an irrational number: many different digits, up to a million.
        for (let i = 1; i <= 20_000; i++) {
            expectSame(i * Math.PI * 16);
            expectSame(i * -Math.SQRT2);
        }
    });

    it('gives the same text for very large numbers and what is none', () => {
        for (const value of [
            1e12 + 0.12,
            9.9999e12,
            1e13,
            1e15,
            -1e15,
            1e21,
            1e300,
            Infinity,
            NaN,
        ]) {
            expectSame(value);
        }
    });
});
