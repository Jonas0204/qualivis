import type { AnalysisResult } from '@qualivis/core';
import { type AnalysisState, initialAnalysisState } from '../state/analysisAtoms';

/** The state after an analysis with this result. */
export const doneAnalysis = (result: AnalysisResult): AnalysisState => ({
    ...initialAnalysisState,
    status: 'done',
    result,
});
