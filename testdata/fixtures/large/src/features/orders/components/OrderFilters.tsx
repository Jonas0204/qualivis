import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { Tabs } from '../../../ui/Tabs/Tabs';
import type { Order, OrderInput } from '../types';
import { OrderComments } from './OrderComments';
import { OrderPreview } from './OrderPreview';

type OrderFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: OrderInput) => void;
};

export function OrderFilters({ value, onChange, onSubmit }: OrderFiltersProps) {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <form className="order-filters">
      <OrderComments items={[]} />
      <OrderPreview />
      <Tabs size="small" />
      <Skeleton variant="ghost" />
    </form>
  );
}
