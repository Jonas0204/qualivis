import { cx } from '@emotion/css';
import type { ComponentProps } from 'react';
import { labelStyle } from './QualiLabel.styles';

/** Label of a form control; link it with `htmlFor`. */
export const QualiLabel = ({ className, ...props }: ComponentProps<'label'>) => (
    <>
        {/* biome-ignore lint/a11y/noLabelWithoutControl: the caller passes htmlFor or a control */}
        <label {...props} className={cx(labelStyle, className)} />
    </>
);
