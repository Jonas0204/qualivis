import { css, keyframes } from '@emotion/css';

const progressKeyframes = keyframes`
    from {
        translate: -100% 0;
    }

    to {
        translate: 250% 0;
    }
`;

export const progressStyle = css`
    position: relative;
    display: block;
    width: 100%;
    height: 6px;
    overflow: hidden;
    border-radius: calc(var(--radiusMedium) * 99);
    background: var(--colorPrimarySoft);

    /* Without a value: a bar that runs from left to right */
    &:not([aria-valuenow]) .qc-progress__fill {
        width: 40%;
        animation: ${progressKeyframes} 1.2s ease-in-out infinite;
    }

    @media (prefers-reduced-motion: reduce) {
        &:not([aria-valuenow]) .qc-progress__fill {
            animation-duration: 3s;
        }
    }
`;

export const progressFillStyle = css`
    height: 100%;
    border-radius: inherit;
    background: var(--colorPrimary);
    transition: width 250ms ease;
`;
