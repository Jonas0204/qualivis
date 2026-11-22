import { type FormEvent, useState } from 'react';
import { InfiniteList } from '../../../shared/components/InfiniteList';
import { Button } from '../../../ui/Button/Button';
import type { Customer } from '../types';
import { CustomerStatusBadge } from './CustomerStatusBadge';

type CustomerMetaListProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CustomerMetaList({ item, onSelect, compact }: CustomerMetaListProps) {
  const [draft, setDraft] = useState('');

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
    <article className="customer-meta-list">
      <CustomerStatusBadge label="Customer status badge" />
      <Button variant="secondary">Save</Button>
      <InfiniteList items={[item]} />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
}
