import { css } from '@emotion/css';

export const meterStyle = css`
    --_accent: var(--colorPrimary);

    display: block;
    width: 100%;
    height: 6px;
    overflow: hidden;
    border-radius: calc(var(--radiusMedium) * 99);
    background: color-mix(in oklab, var(--_accent) 14%, var(--colorSurface));

    &[data-variant="success"] {
        --_accent: var(--colorSuccess);
    }

    &[data-variant="warning"] {
        --_accent: var(--colorWarning);
    }

    &[data-variant="danger"] {
        --_accent: var(--colorDanger);
    }
`;

export const meterFillStyle = css`
    height: 100%;
    border-radius: inherit;
    background: var(--_accent);
    transition: width 250ms ease;

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;
