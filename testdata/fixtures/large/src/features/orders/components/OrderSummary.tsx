import { type FormEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { FormField } from '../../../ui/FormField/FormField';
import { TextInput } from '../../../ui/TextInput/TextInput';
import type { Order } from '../types';
import { OrderActionsMenu } from './OrderActionsMenu';

type OrderSummaryProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const OrderSummary = ({ item, onSelect, compact }: OrderSummaryProps) => {
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (!item) {
    return null;
  }

  return (
    <article className="order-summary">
      <OrderActionsMenu />
      <FormField />
      <Button>Cancel</Button>
      <TextInput variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
};
