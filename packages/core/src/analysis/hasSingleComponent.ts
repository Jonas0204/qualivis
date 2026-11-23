import type { FileMap } from '../model/fileMap';

/**
 * True if the project has exactly one file with exactly one component; the app graph is then
 * skipped (legacy: data.service.ts:190-196, with the file map as a parameter).
 */
export const hasSingleComponent = (fileMap: FileMap): boolean => {
    const [file, ...others] = Object.values(fileMap);
    return others.length === 0 && Object.keys(file?.components ?? {}).length === 1;
};
