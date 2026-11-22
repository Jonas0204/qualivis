import { type FormEvent, useEffect, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { MemberNoteItem } from './MemberNoteItem';

type MemberEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const MemberEmptyState = ({ label, size }: MemberEmptyStateProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <span className="member-empty-state">
      <MemberNoteItem />
      <Stack />
      <Badge size="small">Save</Badge>
      <Button variant="secondary">Archive</Button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <time>{formatDate('2024-03-01')}</time>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Export 1</dt>
        <dd>filter</dd>
        <dt>Export 2</dt>
        <dd>archive</dd>
        <dt>Refresh 3</dt>
        <dd>save</dd>
        <dt>Apply 4</dt>
        <dd>share</dd>
        <dt>Export 5</dt>
        <dd>apply</dd>
        <dt>Assign 6</dt>
        <dd>save</dd>
        <dt>Edit 7</dt>
        <dd>assign</dd>
        <dt>Delete 8</dt>
        <dd>approve</dd>
        <dt>Details 9</dt>
        <dd>print</dd>
        <dt>Approve 10</dt>
        <dd>save</dd>
        <dt>Send 11</dt>
        <dd>assign</dd>
        <dt>Save 12</dt>
        <dd>assign</dd>
        <dt>Details 13</dt>
        <dd>send</dd>
        <dt>Send 14</dt>
        <dd>apply</dd>
        <dt>Details 15</dt>
        <dd>delete</dd>
        <dt>Approve 16</dt>
        <dd>import</dd>
        <dt>Cancel 17</dt>
        <dd>edit</dd>
        <dt>Duplicate 18</dt>
        <dd>print</dd>
        <dt>Edit 19</dt>
        <dd>duplicate</dd>
        <dt>Filter 20</dt>
        <dd>archive</dd>
      </dl>
    </span>
  );
};
