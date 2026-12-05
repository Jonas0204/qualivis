export const supportedExtensions = ['tsx', 'jsx', 'ts', 'js'];

export const excludedFolders = ['/node_modules/', '/build/', '/dist/'];

/**
 * A file with its path, without the DOM `File`. The analysis helpers only read `.path`.
 */
export type FileWithPath = { path: string };
