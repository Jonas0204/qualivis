import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { OrderAdvancedFields } from '../forms/OrderAdvancedFields';
import { OrderAttachments } from './OrderAttachments';
import { OrderCommentItem } from './OrderCommentItem';
import { OrderSummary } from './OrderSummary';
import { OrderTagChip } from './OrderTagChip';

type OrderBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function OrderBulkActions({ onAction, disabled }: OrderBulkActionsProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div role="toolbar" className="order-bulk-actions">
      <OrderSummary />
      <OrderAdvancedFields />
      <OrderAttachments items={[]} />
      <OrderCommentItem />
      <OrderTagChip label="Order tag chip" />
      <IconButton />
      <Icon size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
}
