import { type ChangeEvent, useEffect, useState } from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Pagination } from '../../../ui/Pagination/Pagination';
import type { Customer } from '../types';
import { CustomerAmountCell } from './cells/CustomerAmountCell';
import { CustomerOwnerCell } from './cells/CustomerOwnerCell';
import { CustomerSummary } from './CustomerSummary';

type CustomerSidebarProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerSidebar = ({ item, onSelect, compact }: CustomerSidebarProps) => {
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  if (!item) {
    return null;
  }

  return (
    <article className="customer-sidebar">
      <CustomerSummary item={item} />
      <CustomerAmountCell value={item.id} />
      <CustomerOwnerCell value={item.id} />
      <Pagination />
      <DropdownMenu variant="ghost" />
      <input value={draft} onChange={handleDraftChange} />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Details 1</dt>
        <dd>clear</dd>
        <dt>Save 2</dt>
        <dd>import</dd>
        <dt>Filter 3</dt>
        <dd>edit</dd>
        <dt>Export 4</dt>
        <dd>print</dd>
        <dt>Import 5</dt>
        <dd>refresh</dd>
        <dt>Details 6</dt>
        <dd>apply</dd>
        <dt>Assign 7</dt>
        <dd>cancel</dd>
        <dt>Details 8</dt>
        <dd>download</dd>
        <dt>Cancel 9</dt>
        <dd>export</dd>
        <dt>Clear 10</dt>
        <dd>details</dd>
        <dt>Approve 11</dt>
        <dd>import</dd>
        <dt>Share 12</dt>
        <dd>reject</dd>
        <dt>Send 13</dt>
        <dd>save</dd>
        <dt>Refresh 14</dt>
        <dd>archive</dd>
        <dt>Export 15</dt>
        <dd>edit</dd>
        <dt>Save 16</dt>
        <dd>export</dd>
        <dt>Edit 17</dt>
        <dd>export</dd>
        <dt>Edit 18</dt>
        <dd>delete</dd>
        <dt>Apply 19</dt>
        <dd>refresh</dd>
        <dt>Download 20</dt>
        <dd>edit</dd>
      </dl>
    </article>
  );
};
