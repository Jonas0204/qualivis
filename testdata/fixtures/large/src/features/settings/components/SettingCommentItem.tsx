import { type ChangeEvent, useEffect, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Stack } from '../../../ui/Stack/Stack';
import type { Setting } from '../types';
import { SettingIdCell } from './cells/SettingIdCell';

type SettingCommentItemProps = {
  item: Setting;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const SettingCommentItem = ({ item, onSelect, compact }: SettingCommentItemProps) => {
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleClose = () => {
    setOpen(false);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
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

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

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

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <article className="setting-comment-item">
      <SettingIdCell value={item.id} />
      <Icon variant="ghost" />
      <Stack variant="ghost" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <time>{formatDate('2024-03-01')}</time>
      <input value={draft} onChange={handleDraftChange} />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Send 1</dt>
        <dd>clear</dd>
        <dt>Refresh 2</dt>
        <dd>import</dd>
        <dt>Clear 3</dt>
        <dd>save</dd>
        <dt>Filter 4</dt>
        <dd>approve</dd>
        <dt>Filter 5</dt>
        <dd>export</dd>
        <dt>Cancel 6</dt>
        <dd>download</dd>
        <dt>Apply 7</dt>
        <dd>print</dd>
        <dt>Save 8</dt>
        <dd>filter</dd>
        <dt>Archive 9</dt>
        <dd>filter</dd>
        <dt>Save 10</dt>
        <dd>delete</dd>
        <dt>Approve 11</dt>
        <dd>cancel</dd>
        <dt>Refresh 12</dt>
        <dd>duplicate</dd>
        <dt>Delete 13</dt>
        <dd>share</dd>
      </dl>
    </article>
  );
};
