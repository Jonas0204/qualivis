import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { Switch } from '../../../ui/Switch/Switch';
import type { Order } from '../types';
import { OrderAvatar } from './OrderAvatar';

type OrderCardProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const OrderCard = ({ item, onSelect, compact }: OrderCardProps) => {
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <article className="order-card">
      <OrderAvatar label="Order avatar" />
      <Switch variant="ghost" />
      <StatCard size="small" />
      <Button>Apply</Button>
      <input value={draft} onChange={handleDraftChange} />
      <span className={'dot dot-' + pickColor('open')} />
    </article>
  );
};
