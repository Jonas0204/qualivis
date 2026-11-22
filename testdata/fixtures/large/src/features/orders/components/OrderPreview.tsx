import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { ShipmentPicker } from '../../shipping/forms/ShipmentPicker';
import type { Order } from '../types';
import { OrderColumnToggle } from './OrderColumnToggle';
import { OrderHistoryItem } from './OrderHistoryItem';
import { OrderSkeletonRow } from './OrderSkeletonRow';

type OrderPreviewProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const OrderPreview = ({ item, onSelect, compact }: OrderPreviewProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <article className="order-preview">
      <OrderHistoryItem item={item} />
      <OrderSkeletonRow label="Order skeleton row" />
      <OrderColumnToggle />
      <Button size="small">Apply</Button>
      <ShipmentPicker />
      {renderCount(3)}
      <button type="button" onClick={handleReset}>Reset</button>
    </article>
  );
};
