import { css } from '@emotion/css';

export const tableFrameStyle = css`
    overflow-x: auto;
    border: var(--borderWidth) solid var(--colorBorder);
    border-radius: var(--radiusLarge);
    background: var(--colorSurface);
`;

export const tableStyle = css`
    width: 100%;
    border-collapse: collapse;
    color: var(--colorText);
    font: 400 14px / 1.4 var(--fontBody);
    font-variant-numeric: tabular-nums;

    & caption {
        padding: 10px 14px;
        color: var(--colorTextMuted);
        font-size: 12px;
        text-align: left;
        caption-side: bottom;
    }

    & th {
        padding: 9px 14px;
        border-bottom: var(--borderWidth) solid var(--colorBorder);
        background: var(--colorSurfaceMuted);
        color: var(--colorTextMuted);
        font-family: var(--labelFont);
        font-size: var(--labelFontSize);
        font-weight: 600;
        letter-spacing: var(--labelLetterSpacing);
        text-align: left;
        text-transform: var(--labelTextTransform);
        white-space: nowrap;
    }

    & td {
        padding: 9px 14px;
        border-bottom: var(--borderWidth) solid var(--colorBorder);
    }

    & tbody tr:last-child td {
        border-bottom: 0;
    }

    & tbody tr:hover {
        background: var(--colorHover);
    }

    & [data-align="end"] {
        text-align: right;
    }
`;
