import { separatorStyle } from './QualiSeparator.styles';

type SeparatorProps = {
    /** `vertical` for a line between items in a row. */
    orientation?: 'horizontal' | 'vertical';
};

/** Thin line between groups of content. */
export const QualiSeparator = ({ orientation = 'horizontal' }: SeparatorProps) => (
    <hr className={separatorStyle} aria-orientation={orientation} />
);
