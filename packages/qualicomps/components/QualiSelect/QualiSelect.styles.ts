import { css } from '@emotion/css';

export const selectStyle = css`
    position: relative;
    display: inline-flex;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;

    /* Arrow, drawn with two borders */
    &::after {
        content: "";
        position: absolute;
        top: 50%;
        right: 13px;
        width: 6px;
        height: 6px;
        margin-top: -5px;
        border: solid var(--colorTextMuted);
        border-width: 0 1.5px 1.5px 0;
        rotate: 45deg;
        pointer-events: none;
    }
`;

export const selectControlStyle = css`
    box-sizing: border-box;
    width: 100%;
    height: var(--controlHeight);
    margin: 0;
    padding: 0 34px 0 10px;
    border: var(--borderWidth) solid var(--colorBorderStrong);
    border-radius: var(--radiusMedium);
    outline: none;
    background: var(--colorSurface);
    color: var(--colorText);
    font: 400 14px var(--fontBody);
    text-overflow: ellipsis;
    cursor: pointer;
    appearance: none;
    transition:
        border-color 120ms ease,
        box-shadow 120ms ease;

    &:hover {
        border-color: color-mix(in oklab, var(--colorBorderStrong), var(--colorText) 30%);
    }

    &:focus-visible {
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

    @supports (appearance: base-select) {
        &,
        &::picker(select) {
            appearance: base-select;
        }
    }

    @supports (appearance: base-select) {
        display: flex;
        align-items: center;
    }

    @supports (appearance: base-select) {
        &::picker-icon {
            display: none;
        }
    }

    @supports (appearance: base-select) {
        &::picker(select) {
            box-sizing: border-box;
            min-width: anchor-size(width);
            margin: 4px 0;
            padding: 4px;
            border: var(--borderWidth) solid var(--colorBorder);
            border-radius: var(--radiusMedium);
            background: var(--colorSurface);
            box-shadow: var(--shadowLarge);
        }
    }

    @supports (appearance: base-select) {
        & option {
            display: flex;
            align-items: center;
            gap: 8px;
            box-sizing: border-box;
            min-height: 38px;
            padding: 7px 10px;
            border-radius: var(--radiusSmall);
            color: var(--colorText);
            font: 400 14px var(--fontBody);
        }
    }

    @supports (appearance: base-select) {
        & option:hover,
        & option:focus-visible {
            outline: none;
            background: var(--colorHover);
        }
    }

    @supports (appearance: base-select) {
        & option:disabled {
            opacity: var(--disabledOpacity);
        }
    }

    @supports (appearance: base-select) {
        & option:checked {
            color: var(--colorPrimarySoftText);
            font-weight: 600;
        }
    }

    @supports (appearance: base-select) {
        & option::checkmark {
            order: 1;
            margin-left: auto;
            color: var(--colorPrimary);
        }
    }
`;
