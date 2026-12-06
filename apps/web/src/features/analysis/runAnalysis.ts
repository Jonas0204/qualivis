import { analyzeProjectAsync, analyzeWorkspaceAsync, type ProjectFiles } from '@qualivis/core';
import { errorText } from '../../lib/errorText';
import { recordDuration } from '../../lib/perfStats';
import { analysisAtom } from '../../state/analysisAtoms';
import { componentIdAtom } from '../../state/componentIdAtom';
import { resetSelectionAtom } from '../../state/selectionAtoms';
import type { StateStore } from '../../state/stateStore';
import { viewModeAtom } from '../../state/viewAtoms';

export type Analyzers = {
    /** Without an app folder: all source files to the analysis. */
    analyzeProject: typeof analyzeProjectAsync;
    /** One app of a monorepo and the files it reaches. */
    analyzeWorkspace: typeof analyzeWorkspaceAsync;
};

const defaultAnalyzers: Analyzers = {
    analyzeProject: analyzeProjectAsync,
    analyzeWorkspace: analyzeWorkspaceAsync,
};

/** The running analysis of each store; a new one aborts it. */
const running = new WeakMap<StateStore, AbortController>();

/**
 * Analyses the upload and keeps the store up to date: progress while running, then the result or
 * an error message. With an app folder only that
 * app and what it uses, else all source files as before. A new analysis aborts the running one,
 * whose progress, result and error are dropped (the title leads back to the upload while an
 * analysis runs). Never rejects.
 */
export const runAnalysis = async (
    project: ProjectFiles,
    appDir: string | undefined,
    store: StateStore,
    analyzers: Partial<Analyzers> = {}
): Promise<void> => {
    const { analyzeProject, analyzeWorkspace } = { ...defaultAnalyzers, ...analyzers };
    running.get(store)?.abort();
    const controller = new AbortController();
    running.set(store, controller);
    const { signal } = controller;
    store.set(analysisAtom, { progress: 0, result: undefined, error: undefined });
    // Go to the graph right away and show the progress bar there.
    store.set(viewModeAtom, 'graph');
    store.set(componentIdAtom, undefined);
    // Nothing stays selected from the project before.
    store.set(resetSelectionAtom);

    const options = {
        signal,
        onProgress: (progress: number) => {
            if (!signal.aborted) {
                store.set(analysisAtom, state => ({ ...state, progress }));
            }
        },
    };
    const startedAt = performance.now();
    try {
        const result = await (appDir === undefined
            ? analyzeProject(project.sources, options)
            : analyzeWorkspace(project, { appDir }, options));
        if (signal.aborted) {
            return;
        }
        recordDuration('analysis', performance.now() - startedAt);
        store.set(analysisAtom, { progress: undefined, result, error: undefined });
    } catch (error) {
        if (signal.aborted) {
            return;
        }
        store.set(analysisAtom, {
            progress: undefined,
            result: undefined,
            error: `Analysis failed: ${errorText(error)}`,
        });
        store.set(viewModeAtom, 'upload');
    }
};
