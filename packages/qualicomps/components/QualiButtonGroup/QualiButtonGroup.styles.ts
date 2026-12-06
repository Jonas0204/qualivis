import { css } from '@emotion/css';

export const buttonGroupStyle = css`
    display: inline-flex;
    min-inline-size: 0;
    margin: 0;
    padding: 0;
    border: 0;
    isolation: isolate;

    & > * {
        border-radius: 0;
    }

    & > * + * {
        margin-left: calc(var(--borderWidth) * -1);
    }

    & > :first-child {
        border-start-start-radius: var(--radiusMedium);
        border-end-start-radius: var(--radiusMedium);
    }

    & > :last-child {
        border-start-end-radius: var(--radiusMedium);
        border-end-end-radius: var(--radiusMedium);
    }

    & > :hover,
    & > :focus-visible {
        z-index: 1;
    }
`;
