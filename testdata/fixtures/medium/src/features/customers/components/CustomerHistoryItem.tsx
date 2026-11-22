import { Button } from '../../../ui/Button/Button';
import type { Customer } from '../types';

type CustomerHistoryItemProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerHistoryItem = ({ item, onSelect, compact }: CustomerHistoryItemProps) => {
  return (
    <article className="customer-history-item">
      <Button size="small">Refresh</Button>
    </article>
  );
};
