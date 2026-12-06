import { type ReactNode, useId } from 'react';
import { choiceDescriptionStyle, choiceStyle, choiceTextStyle } from '../../lib/choice.styles';
import { radioGroupLegendStyle, radioGroupStyle, radioStyle } from './QualiRadioGroup.styles';

export type RadioOption = {
    value: string;
    label: ReactNode;
    description?: ReactNode;
    disabled?: boolean;
};

type RadioGroupProps = {
    /** Shown as the legend of the group. */
    label: ReactNode;
    options: readonly RadioOption[];
    /** Controlled value; or `defaultValue` for an uncontrolled group. */
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    orientation?: 'vertical' | 'horizontal';
};

/** Native radio buttons in a fieldset; arrow keys move between them as usual. */
export const QualiRadioGroup = ({
    label,
    options,
    value,
    defaultValue,
    onChange,
    orientation = 'vertical',
}: RadioGroupProps) => {
    const name = useId();
    return (
        <fieldset className={radioGroupStyle} data-orientation={orientation}>
            <legend className={radioGroupLegendStyle}>{label}</legend>
            {options.map(option => (
                <label key={option.value} className={choiceStyle}>
                    <input
                        type="radio"
                        className={radioStyle}
                        name={name}
                        value={option.value}
                        disabled={option.disabled}
                        {...(value === undefined
                            ? { defaultChecked: option.value === defaultValue }
                            : { checked: option.value === value })}
                        onChange={() => onChange?.(option.value)}
                    />
                    <span className={choiceTextStyle}>
                        {option.label}
                        {option.description !== undefined && (
                            <span className={choiceDescriptionStyle}>{option.description}</span>
                        )}
                    </span>
                </label>
            ))}
        </fieldset>
    );
};
