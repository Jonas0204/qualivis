import type { ReactNode } from 'react';
import { QualiIcon } from '../QualiIcon/QualiIcon';
import { alertBodyStyle, alertStyle, alertTitleStyle } from './QualiAlert.styles';

const icons = { info: 'info', success: 'check_circle', warning: 'warning', danger: 'error' };

type AlertProps = {
    variant?: 'info' | 'success' | 'warning' | 'danger';
    /** Material icon name instead of the icon of the variant. */
    icon?: string;
    title?: ReactNode;
    children?: ReactNode;
    /** Announces the alert when it appears (role "alert" for danger, else "status"). */
    live?: boolean;
};

/** A message inside the page, e.g. about an error or a finished task. */
export const QualiAlert = ({
    variant = 'info',
    icon,
    title,
    children,
    live = false,
}: AlertProps) => {
    const role = variant === 'danger' ? 'alert' : 'status';
    return (
        <div className={alertStyle} data-variant={variant} role={live ? role : undefined}>
            <QualiIcon name={icon ?? icons[variant]} />
            <div>
                {title !== undefined && <p className={alertTitleStyle}>{title}</p>}
                {children !== undefined && <div className={alertBodyStyle}>{children}</div>}
            </div>
        </div>
    );
};
