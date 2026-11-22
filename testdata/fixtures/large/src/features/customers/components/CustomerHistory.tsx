import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { Customer } from '../types';
import { CustomerCommentItem } from './CustomerCommentItem';

type CustomerHistoryProps = {
  items: Customer[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const CustomerHistory = ({ items, onSelect, loading }: CustomerHistoryProps) => {
  const [draft, setDraft] = useState('');

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  if (loading) {
    return null;
  }

  return (
    <section className="customer-history">
      {items.map(item => (
        <CustomerCommentItem key={item.id} item={item} />
      ))}
      <Button>Filter</Button>
      <input value={draft} onChange={handleDraftChange} />
    </section>
  );
};
