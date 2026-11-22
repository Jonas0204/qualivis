import { memo } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { OrderCard } from '../../orders/components/OrderCard';

type CustomerColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const CustomerColumnToggle = memo(function CustomerColumnToggle({ onAction, disabled }: CustomerColumnToggleProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div role="toolbar" className="customer-column-toggle">
      <Icon variant="ghost" />
      <OrderCard />
    </div>
  );
});
