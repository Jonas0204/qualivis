import { type FormEvent, useEffect, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { DatePicker } from '../../ui/DatePicker/DatePicker';
import { StatCard } from '../../ui/StatCard/StatCard';
import { Tag } from '../../ui/Tag/Tag';

type UserNameProps = {
  title?: string;
  compact?: boolean;
};

export const UserName = ({ title, compact }: UserNameProps) => {
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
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

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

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

  const handleOpen = () => {
    setOpen(true);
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

  return (
    <div className="user-name">
      <Tag>Refresh</Tag>
      <DatePicker variant="ghost" />
      <Button size="small">Share</Button>
      <StatCard size="small" />
      {renderEmpty()}
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Save 1</dt>
        <dd>assign</dd>
        <dt>Edit 2</dt>
        <dd>save</dd>
        <dt>Send 3</dt>
        <dd>duplicate</dd>
        <dt>Import 4</dt>
        <dd>share</dd>
        <dt>Import 5</dt>
        <dd>export</dd>
        <dt>Details 6</dt>
        <dd>clear</dd>
        <dt>Cancel 7</dt>
        <dd>archive</dd>
        <dt>Approve 8</dt>
        <dd>print</dd>
        <dt>Cancel 9</dt>
        <dd>download</dd>
        <dt>Approve 10</dt>
        <dd>reject</dd>
        <dt>Export 11</dt>
        <dd>approve</dd>
        <dt>Print 12</dt>
        <dd>clear</dd>
      </dl>
    </div>
  );
};
