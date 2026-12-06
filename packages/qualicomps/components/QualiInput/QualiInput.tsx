import { cx } from '@emotion/css';
import type { ComponentProps } from 'react';
import { QualiIcon } from '../QualiIcon/QualiIcon';
import { inputControlStyle, inputStyle } from './QualiInput.styles';

type InputProps = ComponentProps<'input'> & {
    /** Material icon in front of the text, e.g. `search`. */
    icon?: string;
    /** Marks the value as wrong (aria-invalid); the reason goes into a QualiField error. */
    invalid?: boolean;
};

/** One-line text field. Props and `ref` go to the `<input>`; `className` to its frame. */
export const QualiInput = ({ icon, invalid, className, ...props }: InputProps) => (
    <span className={cx(inputStyle, className)}>
        {icon && <QualiIcon name={icon} />}
        <input
            aria-invalid={invalid || undefined}
            {...props}
            className={cx('qc-input__control', inputControlStyle)}
        />
    </span>
);
