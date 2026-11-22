import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { CustomerPreview } from '../../customers/components/CustomerPreview';
import { OrderAvatar } from './OrderAvatar';

type OrderColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const OrderColumnToggle = ({ onAction, disabled }: OrderColumnToggleProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div role="toolbar" className="order-column-toggle">
      <OrderAvatar label="Order avatar" />
      <Button size="small">Clear</Button>
      <CustomerPreview />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      {renderCount(3)}
    </div>
  );
};
