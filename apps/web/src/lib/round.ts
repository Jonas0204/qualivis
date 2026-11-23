/** Rounds to two decimals: enough for milliseconds and far below a pixel at any zoom. */
export const round = (value: number): number => Math.round(value * 100) / 100;

/** '' for 0, '.01' for 1, '.1' for 10, '.99' for 99. */
const fractions = Array.from({ length: 100 }, (_, hundredths) => String(hundredths / 100).slice(1));

/**
 * The same text as `String(round(value))`, but faster: the browser turns whole numbers into text
 * much faster than fractions, and a layout frame writes ten numbers per link.
 */
export const formatRounded = (value: number): string => {
    const hundredths = Math.round(value * 100);
    const size = Math.abs(hundredths);
    // From here on (and for NaN) the digits of the fraction are not exact any more.
    if (!(size < 1e15)) {
        return String(hundredths / 100);
    }
    const text = Math.floor(size / 100) + (fractions[size % 100] ?? '');
    return hundredths < 0 ? `-${text}` : text;
};
