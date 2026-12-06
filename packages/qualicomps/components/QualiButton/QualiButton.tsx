import { cx } from '@emotion/css';
import type { ComponentProps } from 'react';
import { buttonStyle } from './QualiButton.styles';

export type QualiButtonProps = ComponentProps<'button'> & {
    /** `ghost` (default) has no background; `primary` is for the main action of a view. */
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link';
    /** `icon` and `icon-sm` are square; such a button needs an `aria-label`. */
    size?: 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm';
};

/** A plain `<button>` of type "button" unless `type` says otherwise. */
export const QualiButton = ({
    variant = 'ghost',
    size = 'md',
    className,
    ...props
}: QualiButtonProps) => (
    <button
        type="button"
        {...props}
        className={cx('qc-button', buttonStyle, className)}
        data-variant={variant}
        data-size={size}
    />
);
