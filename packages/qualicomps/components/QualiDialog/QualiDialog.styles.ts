import { css } from '@emotion/css';

export const dialogKindStyle = css`
    &[data-kind="dialog"] {
        width: var(--_width);
        margin: auto;
        border-radius: var(--radiusLarge);
        opacity: 1;
        scale: 1;
        transition:
            opacity 150ms ease,
            scale 150ms ease,
            overlay 150ms allow-discrete,
            display 150ms allow-discrete;
    }

    &[data-kind="dialog"]:not([open]) {
        opacity: 0;
        scale: 0.97;
    }

    @starting-style {
        &[data-kind="dialog"][open] {
            opacity: 0;
            scale: 0.97;
        }
    }

    &[data-size="sm"] {
        --_width: 400px;
    }

    &[data-size="md"] {
        --_width: 520px;
    }

    &[data-size="lg"] {
        --_width: 720px;
    }

    @media (prefers-reduced-motion: reduce) {
        &[data-kind="dialog"] {
            transition: none;
        }
    }
`;
