import { cx } from '@emotion/css';
import type { ComponentProps } from 'react';
import { selectControlStyle, selectStyle } from './QualiSelect.styles';

export type SelectOption = { value: string; label: string; disabled?: boolean };

type SelectProps = Omit<ComponentProps<'select'>, 'children' | 'multiple'> & {
    options: readonly SelectOption[];
    /** Marks the value as wrong (aria-invalid). */
    invalid?: boolean;
};

/**
 * Native `<select>`: keyboard, screen readers and the mobile picker work as the browser does it.
 * Props and `ref` go to the `<select>`; `className` to its frame.
 */
export const QualiSelect = ({ options, invalid, className, ...props }: SelectProps) => (
    <span className={cx(selectStyle, className)}>
        <select aria-invalid={invalid || undefined} {...props} className={selectControlStyle}>
            {options.map(option => (
                <option key={option.value} value={option.value} disabled={option.disabled}>
                    {option.label}
                </option>
            ))}
        </select>
    </span>
);
