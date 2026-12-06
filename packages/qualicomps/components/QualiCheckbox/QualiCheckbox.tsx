import { type ComponentProps, type ReactNode, useEffect, useRef } from 'react';
import { choiceDescriptionStyle, choiceStyle, choiceTextStyle } from '../../lib/choice.styles';
import { checkboxStyle } from './QualiCheckbox.styles';

type CheckboxProps = Omit<ComponentProps<'input'>, 'type'> & {
    /** Text next to the box; without it the box needs an `aria-label`. */
    label?: ReactNode;
    description?: ReactNode;
    /** Shows a dash for "some of them" (sets the DOM property, no attribute exists). */
    indeterminate?: boolean;
};

/** Native checkbox with its own look. */
export const QualiCheckbox = ({
    label,
    description,
    indeterminate = false,
    ...props
}: CheckboxProps) => {
    const ref = useRef<HTMLInputElement>(null);
    useEffect(() => {
        if (ref.current) {
            ref.current.indeterminate = indeterminate;
        }
    }, [indeterminate]);

    const box = <input ref={ref} type="checkbox" {...props} className={checkboxStyle} />;
    return label === undefined ? (
        box
    ) : (
        // biome-ignore lint/a11y/noLabelWithoutControl: the input is `box` inside the label
        <label className={choiceStyle}>
            {box}
            <span className={choiceTextStyle}>
                {label}
                {description !== undefined && (
                    <span className={choiceDescriptionStyle}>{description}</span>
                )}
            </span>
        </label>
    );
};
