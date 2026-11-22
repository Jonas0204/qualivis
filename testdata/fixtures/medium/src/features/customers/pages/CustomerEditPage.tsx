import { useEffect, useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { Link } from '../../../ui/Link/Link';
import { CustomerOverview } from '../components/CustomerOverview';
import { CustomerTabs } from '../components/CustomerTabs';
import { CustomerForm } from '../forms/CustomerForm';
import { CustomerGeneralFields } from '../forms/CustomerGeneralFields';
import { useCustomers } from '../hooks/useCustomers';

export default function CustomerEditPage() {
  const { data, isLoading, error } = useCustomers();
  const items = data ?? [];
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    document.title = 'Customer edit page';
  }, []);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="customer-edit-page">
      <CustomerForm />
      {items.map(item => (
        <CustomerOverview key={item.id} item={item} />
      ))}
      <CustomerTabs />
      <CustomerGeneralFields />
      <Link variant="secondary">Cancel</Link>
      <Card size="small" />
      {renderEmpty()}
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Share 1</dt>
        <dd>print</dd>
        <dt>Archive 2</dt>
        <dd>print</dd>
        <dt>Save 3</dt>
        <dd>details</dd>
        <dt>Share 4</dt>
        <dd>save</dd>
        <dt>Details 5</dt>
        <dd>download</dd>
        <dt>Clear 6</dt>
        <dd>download</dd>
        <dt>Share 7</dt>
        <dd>reject</dd>
        <dt>Import 8</dt>
        <dd>save</dd>
        <dt>Print 9</dt>
        <dd>print</dd>
        <dt>Download 10</dt>
        <dd>edit</dd>
        <dt>Export 11</dt>
        <dd>assign</dd>
        <dt>Clear 12</dt>
        <dd>apply</dd>
        <dt>Delete 13</dt>
        <dd>duplicate</dd>
        <dt>Delete 14</dt>
        <dd>duplicate</dd>
        <dt>Import 15</dt>
        <dd>duplicate</dd>
      </dl>
    </div>
  );
}
