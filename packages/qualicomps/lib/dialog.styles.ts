import { css } from '@emotion/css';

// Frame, header and footer of a modal `<dialog>`; shared by Dialog and Sheet.

export const dialogStyle = css`
    box-sizing: border-box;
    max-width: calc(100vw - 32px);
    max-height: calc(100dvh - 32px);
    padding: 0;
    border: var(--borderWidth) solid var(--colorBorder);
    background: var(--colorSurface);
    box-shadow: var(--shadowLarge);
    color: var(--colorText);
    font: 400 14px / 1.5 var(--fontBody);

    &[open] {
        display: flex;
        flex-direction: column;
    }

    &::backdrop {
        background: var(--colorOverlay);
    }
`;

export const dialogHeaderStyle = css`
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 18px 20px 0;

    & .qc-button {
        margin: -4px -8px 0 0;
    }
`;

export const dialogHeadingStyle = css`
    flex: 1;
    min-width: 0;
`;

export const dialogTitleStyle = css`
    margin: 0;
    font-family: var(--fontHeading);
    font-size: 18px;
    font-weight: var(--headingWeight);
    line-height: 1.3;
`;

export const dialogDescriptionStyle = css`
    margin: 6px 0 0;
    color: var(--colorTextMuted);
    font-size: 14px;
`;

export const dialogBodyStyle = css`
    flex: 1;
    overflow: auto;
    padding: 16px 20px;
`;

export const dialogFooterStyle = css`
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    padding: 14px 20px;
    border-top: var(--borderWidth) solid var(--colorBorder);
    background: var(--colorSurfaceMuted);
`;
