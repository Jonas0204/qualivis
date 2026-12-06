import type { FileMap } from './traversalTypes';

/**
 * True if the project has exactly one file with exactly one component; the app graph is then
 * skipped.
 */
export const hasSingleComponent = (fileMap: FileMap): boolean => {
    const [file, ...others] = Object.values(fileMap);
    return others.length === 0 && Object.keys(file?.components ?? {}).length === 1;
};
