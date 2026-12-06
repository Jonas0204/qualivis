import { spinnerStyle } from './QualiSpinner.styles';

type SpinnerProps = {
    /** Size in px (default 18). */
    size?: number;
    /** Read by screen readers. */
    label?: string;
};

/** Small turning ring for work without known progress. */
export const QualiSpinner = ({ size = 18, label = 'Loading' }: SpinnerProps) => (
    <span
        className={spinnerStyle}
        role="status"
        aria-label={label}
        style={{ width: size, height: size }}
    />
);
