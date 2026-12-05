import {
    findPythonFolders,
    isComponentFile,
    isConfigFile,
    isExcludedFolder,
    isTestFile,
    type ProjectFiles,
    type SourceFile,
} from '@qualivis/core';

// Sources are the files `isComponentFile` accepts; the core
// filters with the same function. Files in a `.venv` folder, tests, mocks and stories
// and git data are left out as well.
const isSource = (path: string) =>
    !isExcludedFolder(path) && !isTestFile(path) && isComponentFile({ path }) === true;

/** True for a source file for the analysis or a config file. */
const isUploadFile = (path: string): boolean => isSource(path) || isConfigFile(path);

/**
 * Decides from all paths of an upload which files it reads: source and config files, but none in a
 * folder named python that holds a Python project.
 */
export const uploadFileFilter = (paths: readonly string[]): ((path: string) => boolean) => {
    const pythonFolders = findPythonFolders(paths);
    return path =>
        isUploadFile(path) && !pythonFolders.some(folder => path.startsWith(`${folder}/`));
};

/** Splits read files into sources and configs, keeping their order. */
export const toProjectFiles = (files: readonly SourceFile[]): ProjectFiles => ({
    sources: files.filter(file => isSource(file.path)),
    configs: files.filter(file => isConfigFile(file.path)),
});
