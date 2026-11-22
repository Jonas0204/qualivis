import { memo, useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { IconButton } from '../../../ui/IconButton/IconButton';
import type { Customer } from '../types';

type CustomerCommentItemProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerCommentItem = memo(function CustomerCommentItem({ item, onSelect, compact }: CustomerCommentItemProps) {
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (!item) {
    return null;
  }

  return (
    <article className="customer-comment-item">
      <Card variant="ghost" />
      <IconButton />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Send 1</dt>
        <dd>cancel</dd>
        <dt>Save 2</dt>
        <dd>assign</dd>
        <dt>Refresh 3</dt>
        <dd>send</dd>
        <dt>Send 4</dt>
        <dd>refresh</dd>
        <dt>Reject 5</dt>
        <dd>send</dd>
        <dt>Import 6</dt>
        <dd>export</dd>
        <dt>Reject 7</dt>
        <dd>assign</dd>
        <dt>Print 8</dt>
        <dd>send</dd>
      </dl>
    </article>
  );
});
