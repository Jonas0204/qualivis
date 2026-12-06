import { css } from '@emotion/css';
import { QualiProgress } from '@qualivis/qualicomps';
import { useAtomValue } from 'jotai';
import { analysisProgressAtom } from '../state/analysisAtoms';

/** At the top edge of the page, above the content. */
const progressStyle = css`
    position: absolute;
    top: 0;
    left: 0;
    z-index: 3;
    height: 4px;
    border-radius: 0;
`;

/** Progress bar while the analysis runs; reads the atom itself, so that only the bar renders. */
export const AnalysisProgress = () => {
    const progress = useAtomValue(analysisProgressAtom);

    return (
        progress !== undefined && (
            <QualiProgress value={progress} label="Analysis" className={progressStyle} />
        )
    );
};
