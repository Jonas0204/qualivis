import { css } from '@emotion/css';

export const textareaStyle = css`
    display: block;
    box-sizing: border-box;
    width: 100%;
    min-height: 84px;
    margin: 0;
    padding: 8px 10px;
    border: var(--borderWidth) solid var(--colorBorderStrong);
    border-radius: var(--radiusMedium);
    outline: none;
    background: var(--colorSurface);
    color: var(--colorText);
    font: 400 14px / 1.5 var(--fontBody);
    resize: vertical;
    transition:
        border-color 120ms ease,
        box-shadow 120ms ease;

    &::placeholder {
        color: var(--colorTextMuted);
        opacity: 0.8;
    }

    &:focus {
        border-color: var(--colorPrimary);
        box-shadow: 0 0 0 3px color-mix(in oklab, var(--colorPrimary) 22%, transparent);
    }

    &[aria-invalid="true"] {
        border-color: var(--colorDanger);
    }

    &:disabled {
        opacity: var(--disabledOpacity);
        cursor: not-allowed;
    }
`;
