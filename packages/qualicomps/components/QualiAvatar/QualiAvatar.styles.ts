import { css } from '@emotion/css';

export const avatarStyle = css`
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
    overflow: hidden;
    border-radius: 50%;
    background: var(--colorPrimarySoft);
    color: var(--colorPrimarySoftText);
    font-family: var(--fontBody);
    font-weight: 600;
    line-height: 1;
    user-select: none;

    &[data-shape="square"] {
        border-radius: var(--radiusMedium);
    }

    & > img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
`;

export const avatarNameStyle = css`
    /* The full name for screen readers in place of the initials */
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
`;
