import { css } from '@emotion/css';
import { QualiButton } from '@qualivis/qualicomps';
import { useSetAtom } from 'jotai';
import { viewModeAtom } from '../state/viewAtoms';

const toolbarStyle = css`
    /* Top bar of the app: sticky toolbar with the title */
    position: sticky;
    top: 0;
    z-index: 1;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    height: 48px;
    padding: 0 8px;
    border-bottom: var(--borderWidth) solid var(--colorBorder);
    background: var(--colorSurface);
`;

const titleStyle = css`
    font-family: var(--fontHeading);
    font-size: 17px;
    font-weight: var(--headingWeight);
    color: var(--colorPrimary);
`;

/** Top bar; the title returns to the upload view and keeps the analysis in memory. */
export const Toolbar = () => {
    const setViewMode = useSetAtom(viewModeAtom);

    return (
        <header className={toolbarStyle}>
            <QualiButton className={titleStyle} onClick={() => setViewMode('upload')}>
                Qualivis
            </QualiButton>
        </header>
    );
};
