import { Heading } from '../../../ui/Heading/Heading';
import type { Customer } from '../types';
import { CustomerDateCell } from './cells/CustomerDateCell';
import { CustomerOwnerCell } from './cells/CustomerOwnerCell';

type CustomerCardProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerCard = ({ item, onSelect, compact }: CustomerCardProps) => {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <article className="customer-card">
      <CustomerDateCell value={item.id} />
      <CustomerOwnerCell value={item.id} />
      <Heading variant="secondary">Edit</Heading>
      <span className={'dot dot-' + pickColor('open')} />
    </article>
  );
};
