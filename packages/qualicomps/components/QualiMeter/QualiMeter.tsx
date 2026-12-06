import { cx } from '@emotion/css';
import { meterFillStyle, meterStyle } from './QualiMeter.styles';

export type MeterVariant = 'default' | 'success' | 'warning' | 'danger';

type MeterProps = {
    /** The measured value; the bar fills to value / max and stops at both ends. */
    value: number;
    /** Upper end of the scale (default 100). */
    max?: number;
    /** What is measured, for screen readers. */
    label: string;
    /** Value as screen readers say it, e.g. "12 of 20" (default: the number). */
    valueText?: string;
    /** Colour of the fill, e.g. by how close the value is to a limit. */
    variant?: MeterVariant;
    className?: string;
};

/**
 * A measured value on a known scale (a gauge, not a loading bar like QualiProgress). Built as
 * role="meter" because a native `<meter>` cannot be styled the same in every browser.
 */
export const QualiMeter = ({
    value,
    max = 100,
    label,
    valueText,
    variant = 'default',
    className,
}: MeterProps) => {
    const ratio = Number.isFinite(value) && max > 0 ? Math.min(Math.max(value / max, 0), 1) : 0;
    return (
        // biome-ignore lint/a11y/useSemanticElements: a native <meter> cannot be styled the same in every browser
        <div
            className={cx(meterStyle, className)}
            data-variant={variant}
            role="meter"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={max}
            aria-valuenow={Number.isFinite(value) ? value : 0}
            aria-valuetext={valueText}
        >
            <div className={meterFillStyle} style={{ width: `${ratio * 100}%` }} />
        </div>
    );
};
