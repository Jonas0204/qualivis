import { cx } from '@emotion/css';
import { progressFillStyle, progressStyle } from './QualiProgress.styles';

type ProgressProps = {
    value?: number;
    label: string;
    className?: string;
};

/** Progress bar. */
export const QualiProgress = ({ value, label, className }: ProgressProps) => {
    const percent = value === undefined ? undefined : Math.min(100, Math.max(0, value));
    return (
        <div
            className={cx(progressStyle, className)}
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
        >
            <div
                className={cx('qc-progress__fill', progressFillStyle)}
                style={percent === undefined ? undefined : { width: `${percent}%` }}
            />
        </div>
    );
};
