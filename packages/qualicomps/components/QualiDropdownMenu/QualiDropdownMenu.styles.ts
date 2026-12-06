import { css } from '@emotion/css';

export const menuStyle = css`
    min-width: 180px;
    max-width: min(320px, calc(100vw - 16px));
    padding: 4px;
`;

export const menuItemStyle = css`
    display: flex;
    align-items: center;
    gap: 10px;
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: 7px 10px;
    border: 0;
    border-radius: var(--radiusSmall);
    outline: none;
    background: none;
    color: var(--colorText);
    font: 400 14px / 1.3 var(--fontBody);
    text-align: left;
    cursor: pointer;

    &:hover,
    &:focus-visible {
        background: var(--colorHover);
    }

    &:focus-visible {
        box-shadow: inset 0 0 0 1px var(--colorPrimary);
    }

    &[data-danger] {
        color: var(--colorDanger);
    }

    &[aria-disabled="true"] {
        opacity: var(--disabledOpacity);
        cursor: not-allowed;
    }

    & .qc-icon {
        color: var(--colorTextMuted);
        font-size: 18px;
    }

    &[data-danger] .qc-icon {
        color: inherit;
    }
`;

export const menuTextStyle = css`
    flex: 1;
`;

export const menuShortcutStyle = css`
    color: var(--colorTextMuted);
    font: 400 11px var(--fontMonospace);
    letter-spacing: 0.04em;
`;

export const menuLabelStyle = css`
    padding: 8px 10px 4px;
    color: var(--colorTextMuted);
    font-family: var(--labelFont);
    font-size: var(--labelFontSize);
    font-weight: 600;
    letter-spacing: var(--labelLetterSpacing);
    text-transform: var(--labelTextTransform);
`;

export const menuSeparatorStyle = css`
    height: var(--borderWidth);
    border: 0;
    margin: 4px -4px;
    background: var(--colorBorder);
`;
