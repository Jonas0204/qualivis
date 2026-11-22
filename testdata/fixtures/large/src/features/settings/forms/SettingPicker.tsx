import { memo } from 'react';
import { Text } from '../../../ui/Text/Text';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Setting, SettingInput } from '../types';

type SettingPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: SettingInput) => void;
};

export const SettingPicker = memo(function SettingPicker({ value, onChange, onSubmit }: SettingPickerProps) {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <form className="setting-picker">
      <Tooltip>Send</Tooltip>
      <Text variant="secondary">Approve</Text>
    </form>
  );
});
