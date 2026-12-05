/**
 * A file could not be read (moved, deleted or not readable): the error is logged and the upload
 * view shows it.
 */
export const logReadError = (error: unknown) => {
    console.error('Reading files failed:', error);
};
