import { type FormEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageHeader } from '../../../layout/PageHeader';
import { Button } from '../../../ui/Button/Button';
import { Select } from '../../../ui/Select/Select';
import { ProductAssignee } from '../components/ProductAssignee';
import { ProductBulkActions } from '../components/ProductBulkActions';
import { ProductDetailHeader } from '../components/ProductDetailHeader';
import { ProductSidebar } from '../components/ProductSidebar';
import { ProductTabs } from '../components/ProductTabs';
import { useProducts } from '../hooks/useProducts';

export default function ProductListPage() {
  const { data, isLoading, error } = useProducts();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState('name');

  useEffect(() => {
    document.title = 'Product list page';
  }, []);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="product-list-page">
      <PageHeader title="Page header" />
      <PageBreadcrumbs />
      <ProductDetailHeader item={items[0]} />
      <ProductBulkActions />
      <ProductTabs />
      <ProductSidebar item={items[0]} />
      <ProductAssignee item={items[0]} />
      <Button variant="secondary">Save</Button>
      <Select size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleOpen}>Open</button>
      {renderCount(3)}
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <dl className="details">
        <dt>Edit 1</dt>
        <dd>details</dd>
        <dt>Print 2</dt>
        <dd>duplicate</dd>
        <dt>Assign 3</dt>
        <dd>import</dd>
        <dt>Clear 4</dt>
        <dd>import</dd>
        <dt>Filter 5</dt>
        <dd>assign</dd>
        <dt>Details 6</dt>
        <dd>share</dd>
        <dt>Delete 7</dt>
        <dd>filter</dd>
        <dt>Print 8</dt>
        <dd>save</dd>
        <dt>Edit 9</dt>
        <dd>send</dd>
        <dt>Clear 10</dt>
        <dd>import</dd>
        <dt>Refresh 11</dt>
        <dd>apply</dd>
        <dt>Assign 12</dt>
        <dd>clear</dd>
        <dt>Filter 13</dt>
        <dd>export</dd>
        <dt>Refresh 14</dt>
        <dd>share</dd>
        <dt>Export 15</dt>
        <dd>refresh</dd>
        <dt>Refresh 16</dt>
        <dd>assign</dd>
        <dt>Approve 17</dt>
        <dd>reject</dd>
        <dt>Import 18</dt>
        <dd>clear</dd>
        <dt>Delete 19</dt>
        <dd>reject</dd>
        <dt>Clear 20</dt>
        <dd>clear</dd>
        <dt>Download 21</dt>
        <dd>filter</dd>
        <dt>Approve 22</dt>
        <dd>send</dd>
        <dt>Clear 23</dt>
        <dd>delete</dd>
        <dt>Assign 24</dt>
        <dd>share</dd>
        <dt>Download 25</dt>
        <dd>import</dd>
        <dt>Archive 26</dt>
        <dd>duplicate</dd>
        <dt>Duplicate 27</dt>
        <dd>share</dd>
        <dt>Reject 28</dt>
        <dd>clear</dd>
      </dl>
    </div>
  );
}
