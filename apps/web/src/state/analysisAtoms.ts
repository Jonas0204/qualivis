import type { AnalysisResult } from '@qualivis/core';
import { atom } from 'jotai';

type AnalysisStatus = 'idle' | 'running' | 'done' | 'error';

export type AnalysisState = {
    status: AnalysisStatus;
    /** `undefined` hides the progress bar, as in the legacy app. */
    progress: number | undefined;
    result: AnalysisResult | undefined;
    error: string | undefined;
};

export const initialAnalysisState: AnalysisState = {
    status: 'idle',
    progress: undefined,
    result: undefined,
    error: undefined,
};

export const analysisAtom = atom<AnalysisState>(initialAnalysisState);

/**
 * Only the result: what depends on it is computed again only for a new result, not when other
 * fields of the analysis state change.
 */
export const analysisResultAtom = atom(get => get(analysisAtom).result);

/** Only the progress value, so components re-render only when it changes. */
export const analysisProgressAtom = atom(get => get(analysisAtom).progress);

/** Only the error message; set while the status is 'error'. */
export const analysisErrorAtom = atom(get => get(analysisAtom).error);
