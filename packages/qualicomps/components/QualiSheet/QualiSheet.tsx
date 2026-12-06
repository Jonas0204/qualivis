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
import { sheetStyle } from './QualiSheet.styles';

type SheetProps = {
    open: boolean;
    /** Escape, the close button and a click on the backdrop call it. */
    onClose: () => void;
    title: ReactNode;
    description?: ReactNode;
    children?: ReactNode;
    footer?: ReactNode;
    side?: 'left' | 'right';
};

/** Modal panel that slides in from the side of the window, e.g. for settings or details. */
export const QualiSheet = ({
    open,
    onClose,
    title,
    description,
    children,
    footer,
    side = 'right',
}: SheetProps) => {
    const id = useId();
    const ref = useRef<HTMLDialogElement>(null);
    const handleClick = useModalDialog(ref, open, onClose, true);

    return (
        <>
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: the click only closes on the backdrop; Escape does that for keyboards */}
            <dialog
                ref={ref}
                className={cx(dialogStyle, sheetStyle)}
                data-kind="sheet"
                data-side={side}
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
                    <QualiButton size="icon-sm" aria-label="Close" onClick={onClose}>
                        <QualiIcon name="close" />
                    </QualiButton>
                </div>
                {children !== undefined && <div className={dialogBodyStyle}>{children}</div>}
                {footer !== undefined && <div className={dialogFooterStyle}>{footer}</div>}
            </dialog>
        </>
    );
};
