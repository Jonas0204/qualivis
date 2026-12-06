import { css } from '@emotion/css';

// Look of a toggle button; shared by Toggle and ToggleGroup.

export const toggleStyle = css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    box-sizing: border-box;
    min-width: var(--controlHeight);
    height: var(--controlHeight);
    margin: 0;
    padding: 0 10px;
    border: var(--borderWidth) solid transparent;
    border-radius: var(--radiusMedium);
    background: transparent;
    color: var(--colorTextMuted);
    font: 500 14px / 1 var(--fontBody);
    white-space: nowrap;
    cursor: pointer;
    transition:
        background-color 120ms ease,
        color 120ms ease;

    &:hover:not(:disabled) {
        background: var(--colorHover);
        color: var(--colorText);
    }

    &:focus-visible {
        outline: var(--focusRing);
        outline-offset: 2px;
    }

    &[aria-pressed="true"] {
        background: var(--colorPrimarySoft);
        color: var(--colorPrimarySoftText);
    }

    &[data-variant="outline"] {
        border-color: var(--colorBorderStrong);
    }

    &[data-variant="outline"][aria-pressed="true"] {
        border-color: var(--colorPrimary);
    }

    &:disabled {
        opacity: var(--disabledOpacity);
        cursor: not-allowed;
    }

    & .qc-icon {
        font-size: 18px;
    }
`;
