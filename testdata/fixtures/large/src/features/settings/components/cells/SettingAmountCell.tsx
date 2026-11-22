import { memo } from 'react';
import { Badge } from '../../../../ui/Badge/Badge';

type SettingAmountCellProps = {
  value: string;
};

export const SettingAmountCell = memo(function SettingAmountCell({ value }: SettingAmountCellProps) {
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

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <span className="setting-amount-cell">
      <Badge size="small">Send</Badge>
    </span>
  );
});
