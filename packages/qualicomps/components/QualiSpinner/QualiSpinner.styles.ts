import { css, keyframes } from '@emotion/css';

const spinKeyframes = keyframes`
    to {
        rotate: 1turn;
    }
`;

export const spinnerStyle = css`
    display: inline-block;
    flex-shrink: 0;
    box-sizing: border-box;
    border: 2px solid color-mix(in oklab, currentColor 22%, transparent);
    border-top-color: currentColor;
    border-radius: 50%;
    color: var(--colorPrimary);
    animation: ${spinKeyframes} 700ms linear infinite;

    @media (prefers-reduced-motion: reduce) {
        animation-duration: 2s;
    }
`;
