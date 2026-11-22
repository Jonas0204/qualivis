import { type ChangeEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Divider } from '../../../ui/Divider/Divider';
import { CategoryOverview } from '../components/CategoryOverview';
import { CategoryStats } from '../components/CategoryStats';
import { CategoryAdvancedFields } from '../forms/CategoryAdvancedFields';
import { CategoryForm } from '../forms/CategoryForm';
import { useCategories } from '../hooks/useCategories';

export default function CategoryListPage() {
  const { data, isLoading, error } = useCategories();
  const items = data ?? [];
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="category-list-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs title="Page breadcrumbs" />
        {items.map(item => (
          <CategoryStats key={item.id} item={item} />
        ))}
        <CategoryForm />
        <CategoryOverview item={items[0]} />
        <CategoryAdvancedFields />
        <Divider />
        <time>{formatDate('2024-03-01')}</time>
        <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
        <strong>{formatAmount(129900)}</strong>
        <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
        <dl className="details">
          <dt>Approve 1</dt>
          <dd>import</dd>
          <dt>Reject 2</dt>
          <dd>share</dd>
          <dt>Duplicate 3</dt>
          <dd>save</dd>
          <dt>Refresh 4</dt>
          <dd>delete</dd>
          <dt>Export 5</dt>
          <dd>assign</dd>
          <dt>Duplicate 6</dt>
          <dd>details</dd>
          <dt>Refresh 7</dt>
          <dd>delete</dd>
          <dt>Cancel 8</dt>
          <dd>send</dd>
          <dt>Archive 9</dt>
          <dd>details</dd>
          <dt>Details 10</dt>
          <dd>archive</dd>
          <dt>Approve 11</dt>
          <dd>archive</dd>
          <dt>Send 12</dt>
          <dd>filter</dd>
          <dt>Reject 13</dt>
          <dd>reject</dd>
          <dt>Print 14</dt>
          <dd>apply</dd>
          <dt>Details 15</dt>
          <dd>share</dd>
          <dt>Duplicate 16</dt>
          <dd>reject</dd>
          <dt>Clear 17</dt>
          <dd>delete</dd>
          <dt>Refresh 18</dt>
          <dd>approve</dd>
          <dt>Edit 19</dt>
          <dd>refresh</dd>
        </dl>
      </PageContent>
    </div>
  );
}
