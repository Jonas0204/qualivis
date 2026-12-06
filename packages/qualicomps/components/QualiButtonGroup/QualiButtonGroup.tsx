import type { ReactNode } from 'react';
import { buttonGroupStyle } from './QualiButtonGroup.styles';

type ButtonGroupProps = {
    /** What the buttons do together, for screen readers. */
    label: string;
    /** Buttons, best with the same variant (e.g. `outline`). */
    children: ReactNode;
};

/** Buttons joined into one bar. */
export const QualiButtonGroup = ({ label, children }: ButtonGroupProps) => (
    <fieldset aria-label={label} className={buttonGroupStyle}>
        {children}
    </fieldset>
);
