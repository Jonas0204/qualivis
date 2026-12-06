import { cx } from '@emotion/css';
import type { ComponentProps } from 'react';
import { badgeStyle } from './QualiBadge.styles';

type BadgeProps = ComponentProps<'span'> & {
    variant?: 'neutral' | 'primary' | 'outline' | 'success' | 'warning' | 'danger';
};

/** Short status label, e.g. a count or a state. */
export const QualiBadge = ({ variant = 'neutral', className, ...props }: BadgeProps) => (
    <span {...props} className={cx(badgeStyle, className)} data-variant={variant} />
);
