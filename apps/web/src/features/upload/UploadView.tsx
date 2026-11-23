import { findAppCandidates, type ProjectFiles, type WorkspacePackage } from '@qualivis/core';
import { useAtomValue, useStore } from 'jotai';
import { type ChangeEvent, type CSSProperties, type FocusEvent, useState } from 'react';
import { Icon } from '../../../../../common-components';
import { errorText } from '../../lib/errorText';
import { useMediaQuery } from '../../lib/useMediaQuery';
import { analysisErrorAtom } from '../../state/analysisAtoms';
import { runAnalysis } from '../analysis/runAnalysis';
import { logReadError } from './logReadError';
import { ProjectChoice } from './ProjectChoice';
import { readInputFiles } from './readInputFiles';
import { useFileDrop } from './useFileDrop';

type AppChoice = { project: ProjectFiles; candidates: readonly WorkspacePackage[] };

// React does not type the non-standard folder-selection attribute.
const folderSelection = { webkitdirectory: '' };

const narrowScreen = '(max-width: 599px)';

const styles = {
    view: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        padding: 16,
    },
    card: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100%',
        maxWidth: 640,
        maxHeight: 400,
        // Longhands, because cardHighlighted overrides the color (React warns about mixing).
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: 'var(--colorBorderStrong)',
        borderRadius: 'var(--radiusLarge)',
        backgroundColor: 'var(--colorSurface)',
        color: 'var(--colorTextMuted)',
        cursor: 'pointer',
        textAlign: 'center',
        userSelect: 'none',
        transition: 'transform 150ms ease-out',
    },
    cardHighlighted: {
        borderColor: 'var(--colorPrimary)',
        color: 'var(--colorText)',
        transform: 'scale(1.05)',
    },
    cardNarrow: { maxWidth: 'none', maxHeight: 'none', transform: 'none' },
    hint: { fontSize: 20, marginTop: 24 },
    fileInput: {
        position: 'absolute',
        width: 1,
        height: 1,
        overflow: 'hidden',
        clipPath: 'inset(50%)',
        whiteSpace: 'nowrap',
    },
    error: { margin: '16px 0 0', color: 'var(--colorDanger)', textAlign: 'center' },
} satisfies Record<string, CSSProperties>;

type UploadCardProps = {
    onProject: (project: ProjectFiles) => void;
    onReadError: (error: unknown) => void;
};

const UploadCard = ({ onProject, onReadError }: UploadCardProps) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
    const { isDraggingOver, dropHandlers } = useFileDrop(onProject, onReadError);
    const isNarrow = useMediaQuery(narrowScreen);
    const isHighlighted = isHovered || isKeyboardFocused || isDraggingOver;

    const handleFolderSelected = ({ currentTarget: { files } }: ChangeEvent<HTMLInputElement>) => {
        if (files) {
            void readInputFiles(files).then(onProject, onReadError);
        }
    };

    const handleFocus = ({ currentTarget }: FocusEvent<HTMLInputElement>) => {
        setIsKeyboardFocused(currentTarget.matches(':focus-visible'));
    };

    return (
        <label
            style={{
                ...styles.card,
                ...(isHighlighted && styles.cardHighlighted),
                ...(isNarrow && styles.cardNarrow),
            }}
            onPointerEnter={() => setIsHovered(true)}
            onPointerLeave={() => setIsHovered(false)}
            {...dropHandlers}
        >
            <Icon name="note_add" size={104} />
            <span style={styles.hint}>
                Drag and drop <br />
                or <br />
                browse a folder
            </span>
            <input
                type="file"
                multiple
                style={styles.fileInput}
                onChange={handleFolderSelected}
                onFocus={handleFocus}
                onBlur={() => setIsKeyboardFocused(false)}
                {...folderSelection}
            />
        </label>
    );
};

/**
 * Start page: takes the upload and starts the analysis. With at least two app candidates (a
 * monorepo) the user first chooses the app folder (ADR-019).
 */
export const UploadView = () => {
    const store = useStore();
    const analysisError = useAtomValue(analysisErrorAtom);
    // The error of the last upload, before any analysis (ADR-011 A27).
    const [uploadError, setUploadError] = useState<string>();
    const error = uploadError ?? analysisError;
    const [appChoice, setAppChoice] = useState<AppChoice>();

    const startAnalysis = (project: ProjectFiles, appDir?: string) => {
        setAppChoice(undefined);
        void runAnalysis(project, appDir, store);
    };

    const handleReadError = (readError: unknown) => {
        logReadError(readError);
        setUploadError(`Reading files failed: ${errorText(readError)}`);
    };

    const handleProject = (project: ProjectFiles) => {
        if (project.sources.length === 0) {
            setUploadError('No .js, .jsx, .ts or .tsx files found.');
            return;
        }
        setUploadError(undefined);
        const candidates = findAppCandidates(project);
        if (candidates.length >= 2) {
            setAppChoice({ project, candidates });
        } else {
            startAnalysis(project);
        }
    };

    return (
        <div style={styles.view}>
            {appChoice ? (
                <ProjectChoice
                    candidates={appChoice.candidates}
                    onAnalyze={appDir => startAnalysis(appChoice.project, appDir)}
                    onCancel={() => setAppChoice(undefined)}
                />
            ) : (
                <UploadCard onProject={handleProject} onReadError={handleReadError} />
            )}
            {error && (
                <p role="alert" style={styles.error}>
                    {error}
                </p>
            )}
        </div>
    );
};
