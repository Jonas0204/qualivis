import { type FormEvent, useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Select } from '../../../ui/Select/Select';
import type { PriceList } from '../types';
import { PriceListAvatar } from './PriceListAvatar';

type PriceListAssigneeProps = {
  item: PriceList;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PriceListAssignee = ({ item, onSelect, compact }: PriceListAssigneeProps) => {
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <article className="price-list-assignee">
      <PriceListAvatar label="Price list avatar" />
      <Button size="small">Export</Button>
      <Select size="small" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      {renderCount(3)}
      <button type="button" onClick={handleReset}>Reset</button>
    </article>
  );
};
