import { memo, useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { Subscription } from '../types';

type SubscriptionAttachmentItemProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const SubscriptionAttachmentItem = memo(function SubscriptionAttachmentItem({ item, onSelect, compact }: SubscriptionAttachmentItemProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="subscription-attachment-item">
      <Button variant="secondary">Duplicate</Button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <span className={'dot dot-' + pickColor('open')} />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <dl className="details">
        <dt>Save 1</dt>
        <dd>reject</dd>
        <dt>Filter 2</dt>
        <dd>archive</dd>
        <dt>Edit 3</dt>
        <dd>assign</dd>
        <dt>Details 4</dt>
        <dd>reject</dd>
        <dt>Cancel 5</dt>
        <dd>refresh</dd>
      </dl>
    </article>
  );
});
