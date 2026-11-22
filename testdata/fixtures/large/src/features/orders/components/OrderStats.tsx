import { useState } from 'react';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { OrderExportDialog } from '../dialogs/OrderExportDialog';
import type { Order } from '../types';
import { OrderAssignee } from './OrderAssignee';
import { OrderAvatar } from './OrderAvatar';
import { OrderHistory } from './OrderHistory';
import { OrderTagChip } from './OrderTagChip';

type OrderStatsProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const OrderStats = ({ item, onSelect, compact }: OrderStatsProps) => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="order-stats">
      <OrderHistory items={[item]} />
      <OrderAssignee item={item} />
      {open && <OrderExportDialog item={item} onClose={handleClose} />}
      <OrderTagChip label="Order tag chip" />
      <OrderAvatar label="Order avatar" />
      <Toolbar size="small" />
      <IconButton size="small" />
      <StatusBadge title="Status badge" />
      {renderCount(3)}
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
