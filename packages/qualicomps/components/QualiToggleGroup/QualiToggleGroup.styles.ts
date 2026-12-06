import { css } from '@emotion/css';

export const toggleGroupStyle = css`
    display: inline-flex;
    min-inline-size: 0;
    margin: 0;
    gap: 2px;
    padding: 2px;
    border: var(--borderWidth) solid var(--colorBorder);
    border-radius: calc(var(--radiusMedium) + 2px);
    background: var(--colorSurface);

    & .qc-toggle {
        height: calc(var(--controlHeight) - 6px);
    }
`;
