import type { AnalysisResult } from '../model/analysis';
import { buildResult } from './buildResult';
import { analyzeModules } from './escomplex';
import type { EscomplexReport } from './escomplexReport';
import { generateAppGraph } from './generateAppGraph';
import { isComponentFile } from './isComponentFile';
import { parse } from './parser';
import { sortFiles } from './sortFiles';
import { stripTypeWrappers } from './stripTypeWrappers';
import type { AstWithPath, FileMap } from './traversalTypes';
import { traverse } from './traverse';

export type SourceFile = {
    /** Absolute project path starting with '/', e.g. '/my-app/src/App.js'. */
    path: string;
    code: string;
};

export type AnalyzeAsyncOptions = {
    /** Called with the cumulated progress in percent (0..100). */
    onProgress?: (percent: number) => void;
    /** An AbortSignal: once aborted, the analysis stops at the next file and rejects. */
    signal?: { readonly aborted: boolean };
};

/**
 * True if the project has exactly one file with exactly one component; the app graph is then
 * skipped.
 */
const hasSingleComponent = (fileMap: FileMap): boolean => {
    const [file, ...others] = Object.values(fileMap);
    return others.length === 0 && Object.keys(file?.components ?? {}).length === 1;
};

/**
 * Work between two yields, about one frame: the page can draw the progress bar and handle input
 * without waiting after every file: `setTimeout(0)` after every file would take at least 4 ms each
 * once timeouts nest.
 */
const yieldBudgetMs = 16;

/** A message to itself runs after the waiting tasks of the page, without the 4 ms of a timeout. */
const yieldToHost = () =>
    new Promise<void>(resolve => {
        const { port1, port2 } = new MessageChannel();
        port1.addEventListener('message', () => {
            port1.close();
            resolve();
        });
        port1.start();
        port2.postMessage(undefined);
    });

/** Keeps files with components or a default export pointing to a file. */
const filterFileMap = (fileMap: FileMap): FileMap =>
    Object.fromEntries(
        Object.entries(fileMap).filter(
            ([_, file]) =>
                (file.components && Object.keys(file.components).length > 0) ||
                file.defaultExport?.startsWith('/')
        )
    );

/**
 * The analysis as one generator, shared by the sync and the async
 * entry point. It yields the progress increment after each parsed and each traversed file.
 */
const pipeline = function* (files: readonly SourceFile[]): Generator<number, WithReport> {
    const componentFiles = sortFiles(files).filter(isComponentFile);
    const asts: AstWithPath[] = [];
    const fileMap: FileMap = {};
    const progressPercent = (1 / componentFiles.length) * 50;

    for (const file of componentFiles) {
        try {
            asts.push({ ast: stripTypeWrappers(parse(file.code, file.path)), srcPath: file.path });
        } catch (error) {
            console.error('Parsing failed:', file.path, error);
            throw error;
        }
        yield progressPercent;
    }

    const report = analyzeModules(asts);

    for (const file of componentFiles) {
        const { components, defaultExport } = traverse(asts, file.path);
        fileMap[file.path] = {
            components,
            defaultExport: defaultExport as string, // null if there is none
        };
        yield progressPercent;
    }

    const result = filterFileMap(fileMap);
    // Never undefined: traverse always sets components.
    const appGraph = hasSingleComponent(result)
        ? undefined
        : generateAppGraph(result, componentFiles);
    return { result: buildResult(result, report, appGraph), report };
};

type WithReport = { result: AnalysisResult; report: EscomplexReport };

/**
 * The result and the full escomplex report, which the app does not get: the snapshot tests keep
 * it so that the metrics the app leaves out stay visible.
 */
export const analyzeWithReport = (files: readonly SourceFile[]): WithReport => {
    const steps = pipeline(files);
    let step = steps.next();
    while (!step.done) step = steps.next();
    return step.value;
};

/**
 * Analyses a project: components with their graphs and metrics, and the app graph. Input
 * order does not matter. Throws on syntax errors and logs the
 * path of the file.
 */
export const analyzeProject = (files: readonly SourceFile[]): AnalysisResult =>
    analyzeWithReport(files).result;

/**
 * Same result as `analyzeProject`, but yields to the host before the first file and then about
 * once per frame, and reports the cumulated progress (2 calls per component file, the last one
 * ≈ 100). Rejects on syntax errors and when `signal` is aborted.
 */
export const analyzeProjectAsync = async (
    files: readonly SourceFile[],
    options: AnalyzeAsyncOptions = {}
): Promise<AnalysisResult> => {
    const steps = pipeline(files);
    let progress = 0;
    let yieldedAt = Number.NEGATIVE_INFINITY;
    let step = steps.next();
    while (!step.done) {
        if (Date.now() - yieldedAt >= yieldBudgetMs) {
            await yieldToHost();
            yieldedAt = Date.now();
        }
        if (options.signal?.aborted) {
            throw new Error('Analysis aborted');
        }
        progress += step.value;
        options.onProgress?.(progress);
        step = steps.next();
    }
    return step.value.result;
};
