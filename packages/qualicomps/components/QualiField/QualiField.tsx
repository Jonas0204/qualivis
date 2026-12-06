import { type ReactNode, useId } from 'react';
import { QualiLabel } from '../QualiLabel/QualiLabel';
import { fieldErrorStyle, fieldHintStyle, fieldStyle } from './QualiField.styles';

/** Props the field gives its control. */
export type QualiFieldControlProps = {
    id: string;
    'aria-describedby': string | undefined;
    invalid: boolean;
};

type FieldProps = {
    label: ReactNode;
    /** Help text below the control. */
    hint?: ReactNode;
    /** Shown instead of the hint and marks the control as invalid. */
    error?: ReactNode;
    /** Renders the control with the ids that link it to label, hint and error. */
    children: (control: QualiFieldControlProps) => ReactNode;
};

/**
 * Label, control and help or error text, linked for screen readers:
 * `<QualiField label="Name">{props => <QualiInput {...props} />}</QualiField>`.
 */
export const QualiField = ({ label, hint, error, children }: FieldProps) => {
    const id = useId();
    const messageId = `${id}-message`;
    const hasError = error !== undefined && error !== null && error !== false;
    const message = hasError ? error : hint;
    return (
        <div className={fieldStyle}>
            <QualiLabel htmlFor={id}>{label}</QualiLabel>
            {children({
                id,
                'aria-describedby': message === undefined ? undefined : messageId,
                invalid: hasError,
            })}
            {message !== undefined && (
                <p id={messageId} className={hasError ? fieldErrorStyle : fieldHintStyle}>
                    {message}
                </p>
            )}
        </div>
    );
};
