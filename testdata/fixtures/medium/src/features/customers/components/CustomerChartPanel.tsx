import { Tabs } from '../../../ui/Tabs/Tabs';
import type { Customer } from '../types';
import { CustomerIdCell } from './cells/CustomerIdCell';
import { CustomerColumnToggle } from './CustomerColumnToggle';
import { CustomerStatusBadge } from './CustomerStatusBadge';

type CustomerChartPanelProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerChartPanel = ({ item, onSelect, compact }: CustomerChartPanelProps) => {
  return (
    <article className="customer-chart-panel">
      <CustomerColumnToggle />
      <CustomerIdCell value={item.id} />
      <CustomerStatusBadge label="Customer status badge" />
      <Tabs size="small" />
    </article>
  );
};
