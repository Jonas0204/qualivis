import type { CSSProperties } from 'react';
import './Progress.css';

type ProgressProps = {
    value?: number;
    label: string;
    style?: CSSProperties;
};

/** Progress bar. */
export const Progress = ({ value, label, style }: ProgressProps) => {
    const percent = value === undefined ? undefined : Math.min(100, Math.max(0, value));
    return (
        <div
            className="cc-progress"
            style={style}
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
        >
            <div
                className="cc-progress__fill"
                style={percent === undefined ? undefined : { width: `${percent}%` }}
            />
        </div>
    );
};
