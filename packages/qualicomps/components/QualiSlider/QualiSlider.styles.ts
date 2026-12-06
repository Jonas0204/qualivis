import { css } from '@emotion/css';

export const sliderStyle = css`
    --_track: 4px;
    --_thumb: 16px;
    --_round: calc(var(--radiusMedium) * 99);
    --_fillColor: var(--colorPrimary);
    --_bar: linear-gradient(
        to right,
        var(--_fillColor) var(--_fill),
        var(--colorBorder) var(--_fill)
    );

    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 20px;
    margin: 0;
    background: transparent;
    cursor: pointer;
    appearance: none;

    &:disabled {
        --_fillColor: var(--colorBorderStrong);
        opacity: var(--disabledOpacity);
        cursor: not-allowed;
    }

    &::-webkit-slider-runnable-track {
        height: var(--_track);
        border-radius: var(--_round);
        background: var(--_bar);
    }

    &::-moz-range-track {
        height: var(--_track);
        border-radius: var(--_round);
        background: var(--_bar);
    }

    &::-webkit-slider-thumb {
        box-sizing: border-box;
        width: var(--_thumb);
        height: var(--_thumb);
        margin-top: calc((var(--_track) - var(--_thumb)) / 2);
        border: 2px solid var(--_fillColor);
        border-radius: var(--_round);
        background: var(--colorSurface);
        box-shadow: var(--shadowSmall);
        appearance: none;
    }

    &::-moz-range-thumb {
        box-sizing: border-box;
        width: var(--_thumb);
        height: var(--_thumb);
        border: 2px solid var(--_fillColor);
        border-radius: var(--_round);
        background: var(--colorSurface);
    }

    &:focus-visible {
        outline: none;
    }

    &:focus-visible::-webkit-slider-thumb {
        outline: var(--focusRing);
        outline-offset: 2px;
    }

    &:focus-visible::-moz-range-thumb {
        outline: var(--focusRing);
        outline-offset: 2px;
    }
`;
