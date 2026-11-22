import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { NotesPanel } from '../../../shared/components/NotesPanel';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { ProductBulkActions } from '../components/ProductBulkActions';
import { ProductOverview } from '../components/ProductOverview';
import { ProductSummary } from '../components/ProductSummary';
import { ProductTags } from '../components/ProductTags';
import { useProducts } from '../hooks/useProducts';

export default function ProductDetailPage() {
  const { data, isLoading, error } = useProducts();
  const items = data ?? [];
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="product-detail-page">
      <PageContent>
        <PageHeader />
        <PageBreadcrumbs />
        <ProductBulkActions />
        <ProductOverview item={items[0]} />
        {items.map(item => (
          <ProductSummary key={item.id} item={item} />
        ))}
        <ProductTags items={items} />
        <Icon />
        <IconButton variant="ghost" />
        <NotesPanel title="Notes panel" />
        <UserAvatar title="User avatar" />
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
        <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
        <span className={'dot dot-' + pickColor('open')} />
        <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
        {renderCount(3)}
        <span className="count">{formatCount(1250)}</span>
        <dl className="details">
          <dt>Share 1</dt>
          <dd>archive</dd>
          <dt>Refresh 2</dt>
          <dd>import</dd>
          <dt>Duplicate 3</dt>
          <dd>filter</dd>
          <dt>Refresh 4</dt>
          <dd>delete</dd>
          <dt>Send 5</dt>
          <dd>filter</dd>
          <dt>Print 6</dt>
          <dd>save</dd>
          <dt>Export 7</dt>
          <dd>edit</dd>
          <dt>Approve 8</dt>
          <dd>assign</dd>
          <dt>Export 9</dt>
          <dd>clear</dd>
          <dt>Print 10</dt>
          <dd>send</dd>
          <dt>Filter 11</dt>
          <dd>send</dd>
          <dt>Reject 12</dt>
          <dd>download</dd>
          <dt>Send 13</dt>
          <dd>share</dd>
          <dt>Edit 14</dt>
          <dd>import</dd>
          <dt>Print 15</dt>
          <dd>export</dd>
          <dt>Delete 16</dt>
          <dd>filter</dd>
          <dt>Archive 17</dt>
          <dd>cancel</dd>
          <dt>Cancel 18</dt>
          <dd>clear</dd>
          <dt>Print 19</dt>
          <dd>import</dd>
          <dt>Clear 20</dt>
          <dd>archive</dd>
          <dt>Export 21</dt>
          <dd>send</dd>
          <dt>Duplicate 22</dt>
          <dd>download</dd>
          <dt>Cancel 23</dt>
          <dd>filter</dd>
          <dt>Details 24</dt>
          <dd>clear</dd>
          <dt>Delete 25</dt>
          <dd>filter</dd>
        </dl>
      </PageContent>
    </div>
  );
}
