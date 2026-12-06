import { css } from '@emotion/css';

export const breadcrumbStyle = css`
    & ol {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin: 0;
        padding: 0;
        color: var(--colorTextMuted);
        font: 400 13px / 1.4 var(--fontBody);
        list-style: none;
    }

    & li {
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }

    & li + li::before {
        content: "/";
        color: var(--colorBorderStrong);
    }

    & a,
    & button {
        padding: 0;
        border: 0;
        border-radius: var(--radiusSmall);
        background: none;
        color: inherit;
        font: inherit;
        text-decoration: none;
        cursor: pointer;
    }

    & a:hover,
    & button:hover {
        color: var(--colorText);
        text-decoration: underline;
    }

    & a:focus-visible,
    & button:focus-visible {
        outline: var(--focusRing);
        outline-offset: 2px;
    }

    & [aria-current="page"] {
        color: var(--colorText);
        font-weight: 600;
    }
`;
