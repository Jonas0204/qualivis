import { cx } from '@emotion/css';
import type { ComponentProps, ReactNode } from 'react';
import { tableFrameStyle, tableStyle } from './QualiTable.styles';

type TableProps = ComponentProps<'table'> & {
    /** Short description, shown below the table. */
    caption?: ReactNode;
};

/**
 * Data table in a frame that scrolls sideways when it is too wide. Write `thead`, `tbody`, `tr`,
 * `th` and `td` as usual; `data-align="end"` right-aligns a cell (numbers).
 */
export const QualiTable = ({ caption, className, children, ...props }: TableProps) => (
    <div className={tableFrameStyle}>
        <table {...props} className={cx(tableStyle, className)}>
            {caption !== undefined && <caption>{caption}</caption>}
            {children}
        </table>
    </div>
);
