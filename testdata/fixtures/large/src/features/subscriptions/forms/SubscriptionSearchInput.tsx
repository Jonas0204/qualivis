import { useState } from 'react';
import { Tag } from '../../../ui/Tag/Tag';
import type { Subscription, SubscriptionInput } from '../types';

type SubscriptionSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: SubscriptionInput) => void;
};

export const SubscriptionSearchInput = ({ value, onChange, onSubmit }: SubscriptionSearchInputProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <form className="subscription-search-input">
      <Tag>Approve</Tag>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <dl className="details">
        <dt>Filter 1</dt>
        <dd>clear</dd>
        <dt>Duplicate 2</dt>
        <dd>print</dd>
        <dt>Send 3</dt>
        <dd>apply</dd>
        <dt>Print 4</dt>
        <dd>print</dd>
        <dt>Export 5</dt>
        <dd>download</dd>
        <dt>Import 6</dt>
        <dd>apply</dd>
      </dl>
    </form>
  );
};
