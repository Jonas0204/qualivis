import { css } from '@emotion/css';

export const cardStyle = css`
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    border: var(--borderWidth) solid var(--colorBorder);
    border-radius: var(--radiusLarge);
    background: var(--colorSurface);
    box-shadow: var(--shadowSmall);
    color: var(--colorText);
    font-family: var(--fontBody);
`;

export const cardHeaderStyle = css`
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 16px 18px 0;
`;

export const cardHeadingStyle = css`
    flex: 1;
    min-width: 0;
`;

export const cardTitleStyle = css`
    margin: 0;
    font-family: var(--fontHeading);
    font-size: 16px;
    font-weight: var(--headingWeight);
    line-height: 1.3;
`;

export const cardDescriptionStyle = css`
    margin: 4px 0 0;
    color: var(--colorTextMuted);
    font-size: 13px;
    line-height: 1.45;
`;

export const cardContentStyle = css`
    flex: 1;
    padding: 16px 18px;
    font-size: 14px;
    line-height: 1.5;
`;

export const cardFooterStyle = css`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding: 12px 18px;
    border-top: var(--borderWidth) solid var(--colorBorder);
`;
