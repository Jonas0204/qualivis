import { css, keyframes } from '@emotion/css';

const toastInKeyframes = keyframes`
    from {
        opacity: 0;
        translate: 0 8px;
    }
`;

export const toastRegionStyle = css`
    position: fixed;
    right: 16px;
    bottom: 16px;
    z-index: 1000;
    max-width: calc(100vw - 32px);
`;

export const toastStyle = css`
    display: flex;
    align-items: flex-start;
    gap: 10px;
    box-sizing: border-box;
    width: 360px;
    max-width: 100%;
    padding: 12px 10px 12px 14px;
    border: var(--borderWidth) solid var(--colorBorder);
    border-radius: var(--radiusMedium);
    background: var(--colorSurface);
    box-shadow: var(--shadowLarge);
    color: var(--colorText);
    font: 400 14px / 1.45 var(--fontBody);
    animation: ${toastInKeyframes} 180ms ease-out;

    & > .qc-icon {
        margin-top: 1px;
    }

    &[data-variant="success"] > .qc-icon {
        color: var(--colorSuccess);
    }

    &[data-variant="danger"] > .qc-icon {
        color: var(--colorDanger);
    }

    &[data-variant="neutral"] > .qc-icon {
        color: var(--colorPrimary);
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

export const toastTextStyle = css`
    flex: 1;
    min-width: 0;
    padding-top: 1px;
`;

export const toastTitleStyle = css`
    margin: 0;
    font-weight: 600;
`;

export const toastDescriptionStyle = css`
    margin: 2px 0 0;
    color: var(--colorTextMuted);
    font-size: 13px;
`;

export const toastActionsStyle = css`
    display: flex;
    align-items: center;
    gap: 2px;
`;
