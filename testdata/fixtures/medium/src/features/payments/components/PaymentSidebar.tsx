import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import type { Payment } from '../types';
import { PaymentAssignee } from './PaymentAssignee';
import { PaymentComments } from './PaymentComments';
import { PaymentSummary } from './PaymentSummary';

type PaymentSidebarProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PaymentSidebar({ item, onSelect, compact }: PaymentSidebarProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <article className="payment-sidebar">
      <PaymentAssignee item={item} />
      <PaymentComments items={[item]} />
      <PaymentSummary item={item} />
      <Button size="small">Edit</Button>
      <Text size="small">Archive</Text>
      <time>{formatDate('2024-03-01')}</time>
      {renderCount(3)}
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </article>
  );
}
