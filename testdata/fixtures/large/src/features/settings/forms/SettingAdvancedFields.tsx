import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { PhoneNumber } from '../../../shared/components/PhoneNumber';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { SettingDateCell } from '../components/cells/SettingDateCell';
import type { Setting, SettingInput } from '../types';

type SettingAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: SettingInput) => void;
};

export function SettingAdvancedFields({ value, onChange, onSubmit }: SettingAdvancedFieldsProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <form className="setting-advanced-fields">
      <SettingDateCell value="–" />
      <Checkbox variant="ghost" />
      <PhoneNumber />
      <MoneyAmount />
    </form>
  );
}
