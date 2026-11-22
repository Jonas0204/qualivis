import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Stack } from '../../ui/Stack/Stack';
import { Tooltip } from '../../ui/Tooltip/Tooltip';
import { SyncStatus } from './SyncStatus';
import { UserAvatar } from './UserAvatar';

type EmptySearchProps = {
  title?: string;
  compact?: boolean;
};

export const EmptySearch = ({ title, compact }: EmptySearchProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div className="empty-search">
      <UserAvatar title="User avatar" />
      <SyncStatus />
      <Tooltip size="small">Print</Tooltip>
      <Stack size="small" />
      <button type="button" onClick={handleReset}>Reset</button>
      {renderCount(3)}
      <time>{formatDate('2024-03-01')}</time>
      <input value={draft} onChange={handleDraftChange} />
      <strong>{formatAmount(129900)}</strong>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <dl className="details">
        <dt>Send 1</dt>
        <dd>filter</dd>
        <dt>Approve 2</dt>
        <dd>share</dd>
        <dt>Refresh 3</dt>
        <dd>clear</dd>
        <dt>Share 4</dt>
        <dd>clear</dd>
        <dt>Export 5</dt>
        <dd>apply</dd>
        <dt>Export 6</dt>
        <dd>send</dd>
        <dt>Clear 7</dt>
        <dd>duplicate</dd>
        <dt>Cancel 8</dt>
        <dd>print</dd>
        <dt>Details 9</dt>
        <dd>edit</dd>
        <dt>Import 10</dt>
        <dd>download</dd>
        <dt>Approve 11</dt>
        <dd>import</dd>
        <dt>Duplicate 12</dt>
        <dd>archive</dd>
        <dt>Share 13</dt>
        <dd>details</dd>
        <dt>Delete 14</dt>
        <dd>export</dd>
        <dt>Download 15</dt>
        <dd>clear</dd>
      </dl>
    </div>
  );
};
