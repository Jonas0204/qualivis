import { type ChangeEvent, useState } from 'react';
import { TeamPicker } from '../../../shared/components/TeamPicker';
import { Button } from '../../../ui/Button/Button';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { OrderAvatar } from './OrderAvatar';

type OrderEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function OrderEmptyState({ label, size }: OrderEmptyStateProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <span className="order-empty-state">
      <OrderAvatar label="Order avatar" />
      <DatePicker size="small" />
      <Button>Edit</Button>
      <TeamPicker />
      <input value={draft} onChange={handleDraftChange} />
    </span>
  );
}
