import { css } from '@emotion/css';

export const tabsListStyle = css`
    display: flex;
    gap: 4px;
    border-bottom: var(--borderWidth) solid var(--colorBorder);
`;

export const tabsTabStyle = css`
    position: relative;
    margin: 0 0 calc(var(--borderWidth) * -1);
    padding: 9px 12px;
    border: 0;
    border-bottom: 2px solid transparent;
    border-radius: var(--radiusSmall) var(--radiusSmall) 0 0;
    background: none;
    color: var(--colorTextMuted);
    font: 500 14px / 1 var(--fontBody);
    white-space: nowrap;
    cursor: pointer;

    &:hover:not(:disabled) {
        color: var(--colorText);
        background: var(--colorHover);
    }

    &:focus-visible {
        outline: var(--focusRing);
        outline-offset: -2px;
    }

    &[aria-selected="true"] {
        border-bottom-color: var(--colorPrimary);
        color: var(--colorText);
    }

    &:disabled {
        opacity: var(--disabledOpacity);
        cursor: not-allowed;
    }
`;

export const tabsStyle = css`
    /* Segmented look: the tabs sit in a sunken bar */
    &[data-variant="segmented"] .qc-tabs__list {
        display: inline-flex;
        gap: 2px;
        padding: 3px;
        border: 0;
        border-radius: var(--radiusMedium);
        background: var(--colorSurfaceMuted);
        box-shadow: inset 0 0 0 var(--borderWidth) var(--colorBorder);
    }

    &[data-variant="segmented"] .qc-tabs__tab {
        margin: 0;
        padding: 7px 12px;
        border: 0;
        border-radius: calc(var(--radiusMedium) - 2px);
    }

    &[data-variant="segmented"] .qc-tabs__tab[aria-selected="true"] {
        background: var(--colorSurface);
        box-shadow:
            0 0 0 var(--borderWidth) var(--colorBorder),
            var(--shadowSmall);
    }
`;

export const tabsPanelStyle = css`
    padding-top: 14px;
    color: var(--colorText);
    font: 400 14px / 1.5 var(--fontBody);

    &:focus-visible {
        outline: var(--focusRing);
        outline-offset: 2px;
    }
`;
