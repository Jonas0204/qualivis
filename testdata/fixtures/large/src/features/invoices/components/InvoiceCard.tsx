import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { OrderStatusBadge } from '../../orders/components/OrderStatusBadge';
import type { Invoice } from '../types';
import { InvoiceHistoryItem } from './InvoiceHistoryItem';

type InvoiceCardProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function InvoiceCard({ item, onSelect, compact }: InvoiceCardProps) {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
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

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <article className="invoice-card">
      <InvoiceHistoryItem item={item} />
      <Spinner size="small" />
      <Button variant="secondary">Import</Button>
      <OrderStatusBadge label="Order status badge" />
      {renderEmpty()}
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Duplicate 1</dt>
        <dd>delete</dd>
        <dt>Reject 2</dt>
        <dd>apply</dd>
        <dt>Archive 3</dt>
        <dd>duplicate</dd>
        <dt>Details 4</dt>
        <dd>cancel</dd>
        <dt>Refresh 5</dt>
        <dd>filter</dd>
        <dt>Import 6</dt>
        <dd>approve</dd>
        <dt>Send 7</dt>
        <dd>edit</dd>
        <dt>Download 8</dt>
        <dd>download</dd>
      </dl>
    </article>
  );
}
