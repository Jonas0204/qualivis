import { css } from '@emotion/css';
import type { WorkspacePackage } from '@qualivis/core';
import { QualiButton, QualiCard, QualiField, QualiSelect } from '@qualivis/qualicomps';
import { useState } from 'react';

const cardStyle = css`
    /* As wide as the upload card. */
    width: 100%;
    max-width: 640px;
`;

type ProjectChoiceProps = {
    candidates: readonly WorkspacePackage[];
    /** The chosen app folder, or undefined for "Whole project". */
    onAnalyze: (appDir: string | undefined) => void;
    onCancel: () => void;
};

const wholeProject = { value: '', label: 'Whole project' };
export const ProjectChoice = ({ candidates, onAnalyze, onCancel }: ProjectChoiceProps) => {
    const [appDir, setAppDir] = useState('');
    const options = [
        wholeProject,
        ...candidates.map(({ dir, name }) => ({
            value: dir,
            label: name === undefined ? dir : `${name} (${dir})`,
        })),
    ];

    return (
        <QualiCard
            className={cardStyle}
            title="Which folder is the app?"
            description="Only the files the app uses are analysed."
            footer={
                <>
                    <QualiButton variant="outline" onClick={onCancel}>
                        Cancel
                    </QualiButton>
                    <QualiButton
                        variant="primary"
                        onClick={() => onAnalyze(appDir === '' ? undefined : appDir)}
                    >
                        Analyze
                    </QualiButton>
                </>
            }
        >
            <QualiField label="App folder">
                {props => (
                    <QualiSelect
                        {...props}
                        value={appDir}
                        options={options}
                        onChange={event => setAppDir(event.currentTarget.value)}
                    />
                )}
            </QualiField>
        </QualiCard>
    );
};
