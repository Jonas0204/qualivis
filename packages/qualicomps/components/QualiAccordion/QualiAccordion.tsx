import { cx } from '@emotion/css';
import { type ReactNode, useId } from 'react';
import {
    accordionContentStyle,
    accordionItemStyle,
    accordionStyle,
    accordionSummaryStyle,
} from './QualiAccordion.styles';

export type QualiAccordionItem = { id: string; title: ReactNode; content: ReactNode };

type AccordionProps = {
    items: readonly QualiAccordionItem[];
    /** Only one item open at a time (native `<details name>`). */
    exclusive?: boolean;
    /** Ids of the items that start open. */
    defaultOpen?: readonly string[];
};

/** Sections that open and close; native `<details>`, so keyboard and find-in-page just work. */
export const QualiAccordion = ({ items, exclusive = false, defaultOpen = [] }: AccordionProps) => {
    const name = useId();
    return (
        <div className={accordionStyle}>
            {items.map(item => (
                <details
                    key={item.id}
                    className={accordionItemStyle}
                    name={exclusive ? name : undefined}
                    open={defaultOpen.includes(item.id) || undefined}
                >
                    <summary className={cx('qc-accordion__summary', accordionSummaryStyle)}>
                        {item.title}
                    </summary>
                    <div className={accordionContentStyle}>{item.content}</div>
                </details>
            ))}
        </div>
    );
};
