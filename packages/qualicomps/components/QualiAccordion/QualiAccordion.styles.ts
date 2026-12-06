import { css } from '@emotion/css';

export const accordionStyle = css`
    border-top: var(--borderWidth) solid var(--colorBorder);
    color: var(--colorText);
    font-family: var(--fontBody);
`;

export const accordionItemStyle = css`
    border-bottom: var(--borderWidth) solid var(--colorBorder);
    interpolate-size: allow-keywords;

    &[open] > .qc-accordion__summary::after {
        margin-top: 4px;
        rotate: 225deg;
    }

    /* Opens smoothly where the browser can animate to "auto" (Chrome 131+). */
    &::details-content {
        height: 0;
        overflow: clip;
        transition:
            height 200ms ease,
            content-visibility 200ms allow-discrete;
    }

    &[open]::details-content {
        height: auto;
    }

    @media (prefers-reduced-motion: reduce) {
        &::details-content {
            transition: none;
        }
    }
`;

export const accordionSummaryStyle = css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 2px;
    font-size: 14px;
    font-weight: 500;
    list-style: none;
    cursor: pointer;

    &::-webkit-details-marker {
        display: none;
    }

    &:hover {
        text-decoration: underline;
        text-underline-offset: 0.2em;
    }

    &:focus-visible {
        outline: var(--focusRing);
        outline-offset: 2px;
    }

    /* Arrow, drawn with two borders; turns when open */
    &::after {
        content: "";
        flex-shrink: 0;
        width: 6px;
        height: 6px;
        margin: -4px 6px 0 0;
        border: solid var(--colorTextMuted);
        border-width: 0 1.5px 1.5px 0;
        rotate: 45deg;
        transition: rotate 150ms ease;
    }

    @media (prefers-reduced-motion: reduce) {
        &::after {
            transition: none;
        }
    }
`;

export const accordionContentStyle = css`
    padding: 0 2px 14px;
    color: var(--colorTextMuted);
    font-size: 14px;
    line-height: 1.5;
`;
