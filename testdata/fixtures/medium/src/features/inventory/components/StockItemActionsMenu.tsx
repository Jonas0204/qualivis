import { memo, useState } from 'react';
import { DateLabel } from '../../../shared/components/DateLabel';
import { JsonViewer } from '../../../shared/components/JsonViewer';
import { Text } from '../../../ui/Text/Text';

type StockItemActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const StockItemActionsMenu = memo(function StockItemActionsMenu({ onAction, disabled }: StockItemActionsMenuProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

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

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <div role="toolbar" className="stock-item-actions-menu">
      <Text size="small">Clear</Text>
      <JsonViewer />
      <DateLabel title="Date label" />
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
});
