import { css } from '@emotion/css';

export const radioGroupStyle = css`
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
    margin: 0;
    padding: 0;
    border: 0;

    &[data-orientation="horizontal"] {
        flex-direction: row;
        flex-wrap: wrap;
        gap: 10px 20px;
    }
`;

export const radioGroupLegendStyle = css`
    margin-bottom: 10px;
    padding: 0;
    color: var(--colorText);
    font-family: var(--labelFont);
    font-size: var(--labelFontSize);
    font-weight: 600;
    letter-spacing: var(--labelLetterSpacing);
    text-transform: var(--labelTextTransform);
`;

export const radioStyle = css`
    flex-shrink: 0;
    box-sizing: border-box;
    width: 18px;
    height: 18px;
    margin: 0;
    border: var(--borderWidth) solid var(--colorBorderStrong);
    border-radius: 50%;
    background: var(--colorSurface);
    cursor: inherit;
    appearance: none;
    transition:
        background-color 120ms ease,
        border-color 120ms ease,
        box-shadow 120ms ease;

    &:hover:not(:disabled) {
        border-color: var(--colorPrimary);
    }

    &:focus-visible {
        outline: var(--focusRing);
        outline-offset: 2px;
    }

    &:checked {
        border-color: var(--colorPrimary);
        background: var(--colorPrimary);
        box-shadow: inset 0 0 0 4px var(--colorSurface);
    }
`;
