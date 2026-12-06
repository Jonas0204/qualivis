import { css } from '@emotion/css';

// Row of a checkbox, radio button or switch with its label; shared by those components.

export const choiceStyle = css`
    display: inline-flex;
    align-items: flex-start;
    gap: 9px;
    color: var(--colorText);
    font: 400 14px / 1.35 var(--fontBody);
    cursor: pointer;

    &:has(input:disabled) {
        opacity: var(--disabledOpacity);
        cursor: not-allowed;
    }
`;

export const choiceTextStyle = css`
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding-top: 0.5px;
`;

export const choiceDescriptionStyle = css`
    color: var(--colorTextMuted);
    font-size: 12px;
`;
