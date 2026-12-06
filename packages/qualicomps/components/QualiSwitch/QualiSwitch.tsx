import type { ComponentProps, ReactNode } from 'react';
import { choiceDescriptionStyle, choiceStyle, choiceTextStyle } from '../../lib/choice.styles';
import { switchStyle } from './QualiSwitch.styles';

type SwitchProps = Omit<ComponentProps<'input'>, 'type' | 'role'> & {
    /** Text next to the switch; without it the switch needs an `aria-label`. */
    label?: ReactNode;
    description?: ReactNode;
};

/** On/off setting that applies at once: a native checkbox with `role="switch"`. */
export const QualiSwitch = ({ label, description, ...props }: SwitchProps) => {
    const control = (
        // biome-ignore lint/a11y/useAriaPropsForRole: browsers take the checked state of the native checkbox for the switch role
        <input type="checkbox" role="switch" {...props} className={switchStyle} />
    );
    return label === undefined ? (
        control
    ) : (
        // biome-ignore lint/a11y/noLabelWithoutControl: the input is `control` inside the label
        <label className={choiceStyle}>
            {control}
            <span className={choiceTextStyle}>
                {label}
                {description !== undefined && (
                    <span className={choiceDescriptionStyle}>{description}</span>
                )}
            </span>
        </label>
    );
};
