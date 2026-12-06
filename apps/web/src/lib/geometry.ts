export type Point = { x: number; y: number };

/** A rectangle, as getBoundingClientRect() and getBBox() return it. */
export type Rect = { x: number; y: number; width: number; height: number };

/**
 * True when the two rectangles overlap; rectangles that only touch do not count.
 */
export const isColliding = (r1: Rect, r2: Rect): boolean =>
    r1.x + r1.width > r2.x &&
    r1.x < r2.x + r2.width &&
    r1.y + r1.height > r2.y &&
    r1.y < r2.y + r2.height;

/** True when the point lies in the area or on its border. */
export const contains = (area: Rect, x: number, y: number): boolean =>
    x >= area.x && x <= area.x + area.width && y >= area.y && y <= area.y + area.height;

/** The value at share `t` of the way from `from` to `to`. */
export const lerp = (from: number, to: number, t: number): number => from + (to - from) * t;
