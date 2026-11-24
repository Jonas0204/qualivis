/**
 * Rounds to three decimals.
 *
 * Example: 1.23456 → 1.235
 */
export const round = (value: number): number => Math.round(value * 1000) / 1000;

/**
 * How many percent of `limit` the value is, rounded to three decimals; 0 if `limit` is 0.
 *
 * Formula: 100 · value / limit
 *
 * Example: 3 of 16 → 18.75
 */
export const percent = (value: number, limit: number): number =>
    limit === 0 ? 0 : round((value / limit) * 100);

/**
 * The average: the sum of all values divided by their number; 0 without values.
 *
 * Formula: (x₁ + x₂ + … + xₙ) / n
 *
 * Example: 1, 2, 6 → 9 / 3 = 3
 */
export const mean = (values: readonly number[]): number =>
    values.reduce((sum, value) => sum + value, 0) / (values.length || 1);

/**
 * The value in the middle when all are sorted: half of the values are smaller or equal, half are
 * larger or equal. With an even number of values it is the average of the two in the middle; 0
 * without values.
 *
 * Example: 1, 2, 9 → 2
 *
 * Example: 1, 2, 4, 9 → (2 + 4) / 2 = 3
 */
export const median = (values: readonly number[]): number => {
    // Sorts by number without a compare function, unlike a normal array.
    const sorted = Float64Array.from(values).sort();
    const lower = sorted[Math.floor((sorted.length - 1) / 2)] ?? 0;
    const upper = sorted[Math.floor(sorted.length / 2)] ?? 0;
    return (lower + upper) / 2;
};
