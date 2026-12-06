/**
 * Runs `run` in the next animation frame; asking again while it waits does nothing, so there is
 * at most one request. `run` may ask for the next frame.
 */
export const createFrameTask = (run: (now: number) => void) => {
    let frame: number | undefined;
    return {
        request: (): void => {
            frame ??= requestAnimationFrame(now => {
                frame = undefined;
                run(now);
            });
        },
        cancel: (): void => {
            if (frame !== undefined) {
                cancelAnimationFrame(frame);
                frame = undefined;
            }
        },
    };
};
