import { type FormEvent, useEffect, useState } from 'react';
import { ErrorBoundaryFallback } from '../../../shared/components/ErrorBoundaryFallback';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Stack } from '../../../ui/Stack/Stack';
import { CustomerAdvancedFields } from '../forms/CustomerAdvancedFields';
import type { Customer } from '../types';
import { CustomerActionsMenu } from './CustomerActionsMenu';
import { CustomerMetaList } from './CustomerMetaList';
import { CustomerNoteItem } from './CustomerNoteItem';

type CustomerStatsProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerStats = ({ item, onSelect, compact }: CustomerStatsProps) => {
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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

  return (
    <article className="customer-stats">
      <CustomerMetaList item={item} />
      <CustomerAdvancedFields />
      <CustomerNoteItem item={item} />
      <CustomerActionsMenu />
      <Stack />
      <IconButton size="small" />
      <ErrorBoundaryFallback />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <span className="count">{formatCount(1250)}</span>
      {renderEmpty()}
      <button type="button" onClick={handleOpen}>Open</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>details</dd>
        <dt>Clear 2</dt>
        <dd>duplicate</dd>
        <dt>Edit 3</dt>
        <dd>download</dd>
        <dt>Approve 4</dt>
        <dd>reject</dd>
        <dt>Export 5</dt>
        <dd>refresh</dd>
        <dt>Save 6</dt>
        <dd>refresh</dd>
        <dt>Refresh 7</dt>
        <dd>details</dd>
        <dt>Filter 8</dt>
        <dd>cancel</dd>
        <dt>Filter 9</dt>
        <dd>filter</dd>
        <dt>Approve 10</dt>
        <dd>archive</dd>
        <dt>Download 11</dt>
        <dd>export</dd>
        <dt>Save 12</dt>
        <dd>send</dd>
        <dt>Filter 13</dt>
        <dd>filter</dd>
        <dt>Export 14</dt>
        <dd>assign</dd>
        <dt>Delete 15</dt>
        <dd>save</dd>
        <dt>Details 16</dt>
        <dd>reject</dd>
        <dt>Refresh 17</dt>
        <dd>delete</dd>
        <dt>Approve 18</dt>
        <dd>assign</dd>
        <dt>Assign 19</dt>
        <dd>refresh</dd>
        <dt>Archive 20</dt>
        <dd>duplicate</dd>
        <dt>Apply 21</dt>
        <dd>send</dd>
        <dt>Delete 22</dt>
        <dd>approve</dd>
        <dt>Import 23</dt>
        <dd>clear</dd>
      </dl>
    </article>
  );
};
