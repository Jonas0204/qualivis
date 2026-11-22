import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageHeader } from '../../../layout/PageHeader';
import { EmailLink } from '../../../shared/components/EmailLink';
import { Button } from '../../../ui/Button/Button';
import { Inline } from '../../../ui/Inline/Inline';
import { CategoryBulkActions } from '../components/CategoryBulkActions';
import { CategoryDetailHeader } from '../components/CategoryDetailHeader';
import { CategoryOverview } from '../components/CategoryOverview';
import { CategoryTabs } from '../components/CategoryTabs';
import { CategoryForm } from '../forms/CategoryForm';
import { useCategories } from '../hooks/useCategories';

export default function CreateCategoryPage() {
  const { data, isLoading, error } = useCategories();
  const items = data ?? [];
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    document.title = 'Create category page';
  }, []);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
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

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="create-category-page">
      <PageHeader title="Page header" />
      <PageBreadcrumbs />
      <CategoryForm />
      {items.map(item => (
        <CategoryOverview key={item.id} item={item} />
      ))}
      <CategoryTabs />
      {items.map(item => (
        <CategoryDetailHeader key={item.id} item={item} />
      ))}
      <CategoryBulkActions />
      <Inline />
      <Button>Reject</Button>
      <EmailLink />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleReset}>Reset</button>
      {renderEmpty()}
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>export</dd>
        <dt>Cancel 2</dt>
        <dd>clear</dd>
        <dt>Assign 3</dt>
        <dd>reject</dd>
        <dt>Archive 4</dt>
        <dd>import</dd>
        <dt>Share 5</dt>
        <dd>delete</dd>
        <dt>Reject 6</dt>
        <dd>apply</dd>
        <dt>Duplicate 7</dt>
        <dd>filter</dd>
        <dt>Duplicate 8</dt>
        <dd>approve</dd>
        <dt>Cancel 9</dt>
        <dd>approve</dd>
        <dt>Refresh 10</dt>
        <dd>delete</dd>
        <dt>Approve 11</dt>
        <dd>duplicate</dd>
        <dt>Reject 12</dt>
        <dd>print</dd>
      </dl>
    </div>
  );
}
