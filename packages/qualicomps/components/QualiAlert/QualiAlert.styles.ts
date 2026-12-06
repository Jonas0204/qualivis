import { css } from '@emotion/css';

export const alertStyle = css`
    --_accent: var(--colorPrimary);
    --_background: var(--colorPrimarySoft);

    display: flex;
    gap: 10px;
    box-sizing: border-box;
    padding: 12px 14px;
    border: var(--borderWidth) solid color-mix(in oklab, var(--_accent) 35%, transparent);
    border-left: 3px solid var(--_accent);
    border-radius: var(--radiusMedium);
    background: var(--_background);
    color: var(--colorText);
    font: 400 14px / 1.45 var(--fontBody);

    &[data-variant="success"] {
        --_accent: var(--colorSuccess);
        --_background: var(--colorSuccessSoft);
    }

    &[data-variant="warning"] {
        --_accent: var(--colorWarning);
        --_background: var(--colorWarningSoft);
    }

    &[data-variant="danger"] {
        --_accent: var(--colorDanger);
        --_background: var(--colorDangerSoft);
    }

    & > .qc-icon {
        margin-top: 1px;
        color: var(--_accent);
    }
`;

export const alertTitleStyle = css`
    margin: 0 0 2px;
    font-family: var(--fontHeading);
    font-size: 14px;
    font-weight: var(--headingWeight);
`;

export const alertBodyStyle = css`
    color: color-mix(in oklab, var(--colorText), var(--colorTextMuted));
`;
