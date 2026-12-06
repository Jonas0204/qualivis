import { css, keyframes } from '@emotion/css';

const tooltipInKeyframes = keyframes`
    from {
        opacity: 0;
        scale: 0.96;
    }
`;

export const tooltipStyle = css`
    position: fixed;
    inset: auto;
    max-width: 260px;
    margin: 0;
    padding: 5px 8px;
    overflow: hidden;
    border: 0;
    border-radius: var(--radiusSmall);
    background: var(--colorText);
    color: var(--colorSurface);
    font: 500 12px / 1.35 var(--fontBody);
    text-overflow: ellipsis;
    white-space: nowrap;
    pointer-events: none;

    &:not([data-side]) {
        visibility: hidden;
    }

    &:popover-open {
        animation: ${tooltipInKeyframes} 120ms ease-out;
    }

    @media (prefers-reduced-motion: reduce) {
        &:popover-open {
            animation: none;
        }
    }
`;
