import { type ChangeEvent, useState } from 'react';
import { EmailLink } from '../../../shared/components/EmailLink';
import { Divider } from '../../../ui/Divider/Divider';
import type { Order } from '../types';
import { OrderOwnerCell } from './cells/OrderOwnerCell';

type OrderRowProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function OrderRow({ item, onSelect, compact }: OrderRowProps) {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <article className="order-row">
      <OrderOwnerCell value={item.id} />
      <Divider size="small" />
      <EmailLink />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={handleNextPage}>Next</button>
    </article>
  );
}
