import { type ChangeEvent, type FormEvent, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageHeader } from '../../../layout/PageHeader';
import { Divider } from '../../../ui/Divider/Divider';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { RoleActivityPanel } from '../components/RoleActivityPanel';
import { RoleBulkActions } from '../components/RoleBulkActions';
import { RoleStats } from '../components/RoleStats';
import { RoleGeneralFields } from '../forms/RoleGeneralFields';
import { useRoles } from '../hooks/useRoles';

export default function RoleListPage() {
  const { data, isLoading, error } = useRoles();
  const items = data ?? [];
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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

  const handleOpen = () => {
    setOpen(true);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="role-list-page">
      <PageHeader />
      <PageBreadcrumbs />
      <RoleStats item={items[0]} />
      <RoleBulkActions />
      <RoleActivityPanel items={items} />
      <RoleGeneralFields />
      <EmptyState />
      <Divider size="small" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <input value={draft} onChange={handleDraftChange} />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <strong>{formatAmount(129900)}</strong>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleOpen}>Open</button>
      {renderEmpty()}
      {renderCount(3)}
      <dl className="details">
        <dt>Details 1</dt>
        <dd>delete</dd>
        <dt>Archive 2</dt>
        <dd>share</dd>
        <dt>Edit 3</dt>
        <dd>reject</dd>
        <dt>Clear 4</dt>
        <dd>archive</dd>
        <dt>Cancel 5</dt>
        <dd>import</dd>
        <dt>Filter 6</dt>
        <dd>edit</dd>
        <dt>Cancel 7</dt>
        <dd>print</dd>
        <dt>Send 8</dt>
        <dd>export</dd>
        <dt>Clear 9</dt>
        <dd>export</dd>
        <dt>Import 10</dt>
        <dd>reject</dd>
        <dt>Delete 11</dt>
        <dd>refresh</dd>
        <dt>Duplicate 12</dt>
        <dd>duplicate</dd>
        <dt>Filter 13</dt>
        <dd>filter</dd>
        <dt>Details 14</dt>
        <dd>download</dd>
        <dt>Duplicate 15</dt>
        <dd>filter</dd>
        <dt>Edit 16</dt>
        <dd>approve</dd>
        <dt>Cancel 17</dt>
        <dd>approve</dd>
        <dt>Save 18</dt>
        <dd>download</dd>
        <dt>Delete 19</dt>
        <dd>import</dd>
        <dt>Edit 20</dt>
        <dd>filter</dd>
      </dl>
    </div>
  );
}
