import { type AnalyzeAsyncOptions, analyzeProjectAsync } from '../analysis/analyzeProject';
import type { AnalysisResult } from '../model/analysis';
import type { ProjectFiles } from './projectFiles';
import { createImportResolver } from './resolveImport';
import { rewriteImports } from './rewriteImports';
import { selectAppFiles } from './selectFiles';

/** The app folder of a monorepo to analyse, e.g. '/repo/apps/web'. */
export type WorkspaceChoice = { appDir: string };

/**
 * Analyses one app of a monorepo: the files the app reaches (selectAppFiles), with
 * every resolvable import rewritten to a relative path with extension, through the analysis.
 * The rewrite keeps the lines, so the metrics are those of the original code. onProgress covers
 * the analysis only.
 */
export const analyzeWorkspaceAsync = (
    project: ProjectFiles,
    choice: WorkspaceChoice,
    options: AnalyzeAsyncOptions = {}
): Promise<AnalysisResult> => {
    const resolve = createImportResolver(project);
    const files = selectAppFiles(project, choice.appDir, resolve);
    return analyzeProjectAsync(
        files.map(file => rewriteImports(file, resolve)),
        options
    );
};
