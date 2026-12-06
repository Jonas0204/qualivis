import { css } from '@emotion/css';

export const separatorStyle = css`
    flex-shrink: 0;
    align-self: stretch;
    margin: 0;
    border: 0;
    background: var(--colorBorder);

    &[aria-orientation="horizontal"] {
        height: var(--borderWidth);
    }

    &[aria-orientation="vertical"] {
        width: var(--borderWidth);
        height: auto;
    }
`;
