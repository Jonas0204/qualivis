import { memo } from 'react';
import { Stack } from '../../../../ui/Stack/Stack';

type StockItemOwnerCellProps = {
  value: string;
};

export const StockItemOwnerCell = memo(function StockItemOwnerCell({ value }: StockItemOwnerCellProps) {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <span className="stock-item-owner-cell">
      <Stack />
      <time>{formatDate('2024-03-01')}</time>
    </span>
  );
});
