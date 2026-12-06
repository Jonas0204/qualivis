import { css, keyframes } from '@emotion/css';

const skeletonKeyframes = keyframes`
    from {
        background-position:
            150% 0,
            0 0;
    }

    to {
        background-position:
            -50% 0,
            0 0;
    }
`;

export const skeletonStyle = css`
    display: block;
    border-radius: var(--radiusMedium);
    background:
        linear-gradient(
            90deg,
            transparent 0%,
            color-mix(in oklab, var(--colorSurface) 70%, transparent) 50%,
            transparent 100%
        )
        0 0 / 200% 100% no-repeat,
        var(--colorPressed);
    animation: ${skeletonKeyframes} 1.4s ease-in-out infinite;

    &[data-shape="circle"] {
        border-radius: 50%;
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;
