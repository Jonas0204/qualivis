import { useState } from 'react';
import { DateLabel } from '../../../shared/components/DateLabel';
import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Select } from '../../../ui/Select/Select';
import type { Payment } from '../types';
import { PaymentHistory } from './PaymentHistory';
import { PaymentHistoryItem } from './PaymentHistoryItem';
import { PaymentMetaList } from './PaymentMetaList';
import { PaymentRow } from './PaymentRow';
import { PaymentTags } from './PaymentTags';

type PaymentTimelineProps = {
  items: Payment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function PaymentTimeline({ items, onSelect, loading }: PaymentTimelineProps) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="payment-timeline">
      <PaymentTags items={items} />
      <PaymentHistory items={items} />
      {items.map(item => (
        <PaymentMetaList key={item.id} item={item} />
      ))}
      <PaymentRow item={items[0]} />
      <PaymentHistoryItem item={items[0]} />
      <IconButton variant="ghost" />
      <Select variant="ghost" />
      <Icon size="small" />
      <DateLabel />
      <button type="button" onClick={handleNextPage}>Next</button>
    </section>
  );
}
