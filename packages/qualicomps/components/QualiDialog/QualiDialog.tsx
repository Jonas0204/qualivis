import { cx } from '@emotion/css';
import { type ReactNode, useId, useRef } from 'react';
import {
    dialogBodyStyle,
    dialogDescriptionStyle,
    dialogFooterStyle,
    dialogHeaderStyle,
    dialogHeadingStyle,
    dialogStyle,
    dialogTitleStyle,
} from '../../lib/dialog.styles';
import { useModalDialog } from '../../lib/useModalDialog';
import { QualiButton } from '../QualiButton/QualiButton';
import { QualiIcon } from '../QualiIcon/QualiIcon';
import { dialogKindStyle } from './QualiDialog.styles';

type DialogProps = {
    open: boolean;
    /** Escape, the close button and (unless `alert`) a click on the backdrop call it. */
    onClose: () => void;
    title: ReactNode;
    description?: ReactNode;
    children?: ReactNode;
    /** Bottom bar, e.g. Cancel and OK. */
    footer?: ReactNode;
    /**
     * A question the user must answer (role "alertdialog"): no close button, no closing by a click
     * outside. Give the safe button `autoFocus`.
     */
    alert?: boolean;
    size?: 'sm' | 'md' | 'lg';
};

/**
 * Modal dialog on the native `<dialog>`: the page behind is inert, the focus stays inside and goes
 * back to the opener when it closes.
 */
export const QualiDialog = ({
    open,
    onClose,
    title,
    description,
    children,
    footer,
    alert = false,
    size = 'md',
}: DialogProps) => {
    const id = useId();
    const ref = useRef<HTMLDialogElement>(null);
    const handleClick = useModalDialog(ref, open, onClose, !alert);

    return (
        <>
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: the click only closes on the backdrop; Escape does that for keyboards */}
            <dialog
                ref={ref}
                className={cx(dialogStyle, dialogKindStyle)}
                data-kind="dialog"
                data-size={size}
                role={alert ? 'alertdialog' : undefined}
                aria-labelledby={`${id}-title`}
                aria-describedby={description === undefined ? undefined : `${id}-description`}
                onClick={handleClick}
            >
                <div className={dialogHeaderStyle}>
                    <div className={dialogHeadingStyle}>
                        <h2 id={`${id}-title`} className={dialogTitleStyle}>
                            {title}
                        </h2>
                        {description !== undefined && (
                            <p id={`${id}-description`} className={dialogDescriptionStyle}>
                                {description}
                            </p>
                        )}
                    </div>
                    {!alert && (
                        <QualiButton size="icon-sm" aria-label="Close" onClick={onClose}>
                            <QualiIcon name="close" />
                        </QualiButton>
                    )}
                </div>
                {children !== undefined && <div className={dialogBodyStyle}>{children}</div>}
                {footer !== undefined && <div className={dialogFooterStyle}>{footer}</div>}
            </dialog>
        </>
    );
};
