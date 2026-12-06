import { css } from '@emotion/css';

export const switchStyle = css`
    position: relative;
    flex-shrink: 0;
    box-sizing: border-box;
    width: 34px;
    height: 20px;
    margin: 0;
    border: var(--borderWidth) solid var(--colorBorderStrong);
    border-radius: calc(var(--radiusMedium) * 99);
    background: var(--colorSurfaceMuted);
    cursor: inherit;
    appearance: none;
    transition:
        background-color 150ms ease,
        border-color 150ms ease;

    &::before {
        content: "";
        position: absolute;
        top: 2px;
        left: 2px;
        width: 14px;
        height: 14px;
        border-radius: inherit;
        background: var(--colorBorderStrong);
        transition:
            translate 150ms ease,
            background-color 150ms ease;
    }

    &:checked {
        border-color: var(--colorPrimary);
        background: var(--colorPrimary);
    }

    &:checked::before {
        background: var(--colorOnPrimary);
        translate: 14px 0;
    }

    &:focus-visible {
        outline: var(--focusRing);
        outline-offset: 2px;
    }

    @media (prefers-reduced-motion: reduce) {
        &,
        &::before {
            transition: none;
        }
    }
`;
