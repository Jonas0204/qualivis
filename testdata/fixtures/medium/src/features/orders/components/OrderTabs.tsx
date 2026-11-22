import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Tag } from '../../../ui/Tag/Tag';
import { OrderComments } from './OrderComments';
import { OrderSummary } from './OrderSummary';

type OrderTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function OrderTabs({ onAction, disabled }: OrderTabsProps) {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div role="toolbar" className="order-tabs">
      <OrderComments items={[]} />
      <OrderSummary />
      <Tag size="small">Filter</Tag>
      <DatePicker />
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
}
