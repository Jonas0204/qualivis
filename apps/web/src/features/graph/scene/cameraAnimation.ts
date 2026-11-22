import { interpolateTransform, transformAttribute, type ZoomTransform } from './zoomMath';

/** What zooming changes at the zoom group: transform, label size (px) and link width. */
export type ZoomFrame = {
    transform: ZoomTransform;
    labelFontSize: number;
    linkStrokeWidth: number;
};

export const interpolateFrame = (from: ZoomFrame, to: ZoomFrame, t: number): ZoomFrame => ({
    transform: interpolateTransform(from.transform, to.transform, t),
    labelFontSize: from.labelFontSize + (to.labelFontSize - from.labelFontSize) * t,
    linkStrokeWidth: from.linkStrokeWidth + (to.linkStrokeWidth - from.linkStrokeWidth) * t,
});

/**
 * Writes a frame into the zoom group: the transform attribute and two CSS variables, which the
 * labels (GraphNode) and the links (GraphLinks) read. One style change instead of one per label and
 * link, so that zooming renders nothing.
 */
export const writeFrame = (group: SVGGElement, frame: ZoomFrame): void => {
    group.setAttribute('transform', transformAttribute(frame.transform));
    group.style.setProperty('--qv-label-font-size', `${frame.labelFontSize}px`);
    group.style.setProperty('--qv-link-stroke-width', String(frame.linkStrokeWidth));
};

/**
 * Calls `step` once per animation frame with the share of `duration` that has passed, from 0 in
 * the first frame to exactly 1 in the last one. Returns a function that cancels it.
 */
export const animate = (duration: number, step: (t: number) => void): (() => void) => {
    let start: number | undefined;
    let frame: number | undefined;
    const next = (now: number) => {
        start ??= now;
        const t = Math.min((now - start) / duration, 1);
        frame = t < 1 ? requestAnimationFrame(next) : undefined;
        step(t);
    };
    frame = requestAnimationFrame(next);
    return () => {
        if (frame !== undefined) {
            cancelAnimationFrame(frame);
            frame = undefined;
        }
    };
};
