import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { OrderActionsMenu } from '../components/OrderActionsMenu';
import { OrderAvatar } from '../components/OrderAvatar';
import type { Order } from '../types';

type ArchiveOrderDialogProps = {
  item: Order;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchiveOrderDialog = ({ item, onClose, onConfirm }: ArchiveOrderDialogProps) => {
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div role="dialog" className="archive-order-dialog">
      <OrderActionsMenu />
      <OrderAvatar label="Order avatar" />
      <IconButton />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </div>
  );
};
