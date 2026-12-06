import { cx } from '@emotion/css';
import { type ComponentProps, type ReactNode, useId } from 'react';
import {
    cardContentStyle,
    cardDescriptionStyle,
    cardFooterStyle,
    cardHeaderStyle,
    cardHeadingStyle,
    cardStyle,
    cardTitleStyle,
} from './QualiCard.styles';

type CardProps = Omit<ComponentProps<'section'>, 'title'> & {
    title?: ReactNode;
    description?: ReactNode;
    /** Shown on the right of the title, e.g. a menu button. */
    actions?: ReactNode;
    /** Bottom bar, e.g. buttons. */
    footer?: ReactNode;
};

/** Framed section with an optional title, description, actions and footer. */
export const QualiCard = ({
    title,
    description,
    actions,
    footer,
    className,
    children,
    ...props
}: CardProps) => {
    const titleId = useId();
    const hasHeader = title !== undefined || description !== undefined || actions !== undefined;
    return (
        <section
            aria-labelledby={title === undefined ? undefined : titleId}
            {...props}
            className={cx(cardStyle, className)}
        >
            {hasHeader && (
                <div className={cardHeaderStyle}>
                    <div className={cardHeadingStyle}>
                        {title !== undefined && (
                            <h3 id={titleId} className={cardTitleStyle}>
                                {title}
                            </h3>
                        )}
                        {description !== undefined && (
                            <p className={cardDescriptionStyle}>{description}</p>
                        )}
                    </div>
                    {actions}
                </div>
            )}
            <div className={cardContentStyle}>{children}</div>
            {footer !== undefined && <div className={cardFooterStyle}>{footer}</div>}
        </section>
    );
};
