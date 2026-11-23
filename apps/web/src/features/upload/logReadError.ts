/**
 * A file could not be read (moved, deleted or not readable). The legacy app stopped silently;
 * here the error is logged and the upload view shows it (ADR-011 A27).
 */
export const logReadError = (error: unknown) => {
    console.error('Reading files failed:', error);
};
