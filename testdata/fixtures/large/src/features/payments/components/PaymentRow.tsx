import { useEffect, useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import type { Payment } from '../types';
import { PaymentDateCell } from './cells/PaymentDateCell';
import { PaymentIdCell } from './cells/PaymentIdCell';
import { PaymentAttachmentItem } from './PaymentAttachmentItem';

type PaymentRowProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PaymentRow = ({ item, onSelect, compact }: PaymentRowProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <article className="payment-row">
      <PaymentAttachmentItem item={item} />
      <PaymentDateCell value={item.id} />
      <PaymentIdCell value={item.id} />
      <IconButton size="small" />
    </article>
  );
};
