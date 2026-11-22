import { type FormEvent, useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Inline } from '../../../ui/Inline/Inline';
import { OrderTags } from '../components/OrderTags';
import type { Order, OrderInput } from '../types';

type OrderFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: OrderInput) => void;
};

export const OrderForm = ({ value, onChange, onSubmit }: OrderFormProps) => {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <form className="order-form">
      <OrderTags items={[]} />
      <Alert size="small">Edit</Alert>
      <Inline />
    </form>
  );
};
