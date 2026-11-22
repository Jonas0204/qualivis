import { memo } from 'react';
import { Menu } from '../../../../ui/Menu/Menu';
import { StockItemColumnToggle } from '../StockItemColumnToggle';

type StockItemAmountCellProps = {
  value: string;
};

export const StockItemAmountCell = memo(function StockItemAmountCell({ value }: StockItemAmountCellProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <span className="stock-item-amount-cell">
      <StockItemColumnToggle />
      <Menu size="small" />
    </span>
  );
});
