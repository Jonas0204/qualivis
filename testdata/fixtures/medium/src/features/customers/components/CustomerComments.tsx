import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import type { Customer } from '../types';
import { CustomerAmountCell } from './cells/CustomerAmountCell';
import { CustomerActionsMenu } from './CustomerActionsMenu';
import { CustomerHistoryItem } from './CustomerHistoryItem';

type CustomerCommentsProps = {
  items: Customer[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const CustomerComments = ({ items, onSelect, loading }: CustomerCommentsProps) => {
  if (loading) {
    return null;
  }

  return (
    <section className="customer-comments">
      <CustomerAmountCell value="–" />
      <CustomerActionsMenu />
      {items.map(item => (
        <CustomerHistoryItem key={item.id} item={item} />
      ))}
      <DatePicker size="small" />
    </section>
  );
};
