import { css } from '@emotion/css';

export const iconStyle = css`
    display: inline-block;
    flex-shrink: 0;
    width: 1em;
    height: 1em;
    overflow: hidden;
    font-family: "Material Icons", sans-serif;
    font-size: 20px;
    font-style: normal;
    font-weight: normal;
    line-height: 1;
    letter-spacing: normal;
    text-transform: none;
    white-space: nowrap;
    direction: ltr;
    font-feature-settings: "liga";
    -webkit-font-smoothing: antialiased;

    /* Own SVG icons may draw past their box, e.g. the arrowhead of a link. */
    svg& {
        overflow: visible;
    }
`;
