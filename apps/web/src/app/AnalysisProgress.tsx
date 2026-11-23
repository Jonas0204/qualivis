import { Progress } from 'common-components';
import { useAtomValue } from 'jotai';
import { analysisProgressAtom } from '../state/analysisAtoms';

/** Progress bar while the analysis runs; reads the atom itself, so that only the bar renders. */
export const AnalysisProgress = () => {
    const progress = useAtomValue(analysisProgressAtom);

    return (
        progress !== undefined && (
            <Progress
                value={progress}
                label="Analysis"
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    zIndex: 3,
                    height: 4,
                    borderRadius: 0,
                }}
            />
        )
    );
};
