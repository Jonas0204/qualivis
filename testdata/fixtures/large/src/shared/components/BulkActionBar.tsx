import { type FormEvent, useState } from 'react';
import { Table } from '../../ui/Table/Table';
import { Text } from '../../ui/Text/Text';
import { PriorityBadge } from './PriorityBadge';
import { SelectionCheckbox } from './SelectionCheckbox';

type BulkActionBarProps = {
  title?: string;
  compact?: boolean;
};

export const BulkActionBar = ({ title, compact }: BulkActionBarProps) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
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

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <div className="bulk-action-bar">
      <SelectionCheckbox title="Selection checkbox" />
      <PriorityBadge />
      <Table />
      <Text size="small">Delete</Text>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleReset}>Reset</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      {renderCount(3)}
      <button type="submit" onClick={handleSubmit}>Save</button>
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>cancel</dd>
        <dt>Clear 2</dt>
        <dd>import</dd>
        <dt>Archive 3</dt>
        <dd>import</dd>
        <dt>Assign 4</dt>
        <dd>details</dd>
        <dt>Clear 5</dt>
        <dd>cancel</dd>
        <dt>Clear 6</dt>
        <dd>save</dd>
        <dt>Approve 7</dt>
        <dd>share</dd>
        <dt>Import 8</dt>
        <dd>details</dd>
        <dt>Send 9</dt>
        <dd>filter</dd>
        <dt>Archive 10</dt>
        <dd>reject</dd>
        <dt>Print 11</dt>
        <dd>filter</dd>
        <dt>Edit 12</dt>
        <dd>import</dd>
        <dt>Duplicate 13</dt>
        <dd>duplicate</dd>
        <dt>Apply 14</dt>
        <dd>refresh</dd>
        <dt>Cancel 15</dt>
        <dd>print</dd>
      </dl>
    </div>
  );
};
