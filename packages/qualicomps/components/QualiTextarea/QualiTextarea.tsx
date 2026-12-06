import { cx } from '@emotion/css';
import type { ComponentProps } from 'react';
import { textareaStyle } from './QualiTextarea.styles';

type TextareaProps = ComponentProps<'textarea'> & {
    /** Marks the value as wrong (aria-invalid). */
    invalid?: boolean;
};

/** Text field for several lines; the user can make it taller. */
export const QualiTextarea = ({ invalid, className, ...props }: TextareaProps) => (
    <textarea
        aria-invalid={invalid || undefined}
        {...props}
        className={cx(textareaStyle, className)}
    />
);
