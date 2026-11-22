import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { Order, OrderInput } from '../types';
import { OrderColumnToggle } from './OrderColumnToggle';

type OrderSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: OrderInput) => void;
};

export const OrderSortSelect = ({ value, onChange, onSubmit }: OrderSortSelectProps) => {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <form className="order-sort-select">
      <OrderColumnToggle />
      <Button variant="secondary">Refresh</Button>
      <input value={draft} onChange={handleDraftChange} />
    </form>
  );
};
