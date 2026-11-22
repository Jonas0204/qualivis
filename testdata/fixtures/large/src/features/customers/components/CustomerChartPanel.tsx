import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import type { Customer } from '../types';
import { CustomerActionsMenu } from './CustomerActionsMenu';

type CustomerChartPanelProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CustomerChartPanel({ item, onSelect, compact }: CustomerChartPanelProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <article className="customer-chart-panel">
      <CustomerActionsMenu />
      <Avatar variant="ghost" />
      <Button>Apply</Button>
      <IconButton size="small" />
    </article>
  );
}
