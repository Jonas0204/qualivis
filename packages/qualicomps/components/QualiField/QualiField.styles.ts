import { css } from '@emotion/css';

export const fieldStyle = css`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
    font-family: var(--fontBody);
`;

export const fieldHintStyle = css`
    margin: 0;
    font-size: 12px;
    line-height: 1.4;

    color: var(--colorTextMuted);
`;

export const fieldErrorStyle = css`
    margin: 0;
    font-size: 12px;
    line-height: 1.4;

    color: var(--colorDanger);
`;
