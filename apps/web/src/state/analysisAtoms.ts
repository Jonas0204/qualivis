import type { AnalysisResult } from '@qualivis/core';
import { atom } from 'jotai';

export type AnalysisState = {
    /** Set while the analysis runs; `undefined` hides the progress bar, as in the legacy app. */
    progress: number | undefined;
    result: AnalysisResult | undefined;
    error: string | undefined;
};

export const initialAnalysisState: AnalysisState = {
    progress: undefined,
    result: undefined,
    error: undefined,
};

/** How far the analysis is. */
export const analysisStatus = ({ progress, result, error }: AnalysisState) => {
    if (progress !== undefined) return 'running';
    if (error !== undefined) return 'error';
    return result ? 'done' : 'idle';
};

export const analysisAtom = atom<AnalysisState>(initialAnalysisState);

/**
 * Only the result: what depends on it is computed again only for a new result, not when other
 * fields of the analysis state change.
 */
export const analysisResultAtom = atom(get => get(analysisAtom).result);

/** Only the progress value, so components re-render only when it changes. */
export const analysisProgressAtom = atom(get => get(analysisAtom).progress);

/** Only the error message; set when the analysis failed. */
export const analysisErrorAtom = atom(get => get(analysisAtom).error);
