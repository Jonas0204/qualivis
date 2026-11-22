import { type ChangeEvent, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { Badge } from '../../../ui/Badge/Badge';
import { Icon } from '../../../ui/Icon/Icon';
import { CategoryBulkActions } from '../components/CategoryBulkActions';
import { CategoryStats } from '../components/CategoryStats';
import { CategoryTabs } from '../components/CategoryTabs';
import { CategoryToolbar } from '../components/CategoryToolbar';
import { CategoryExportDialog } from '../dialogs/CategoryExportDialog';
import { useCategories } from '../hooks/useCategories';

export default function CategoryDetailPage() {
  const { data, isLoading, error } = useCategories();
  const items = data ?? [];
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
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

  const handleReset = () => {
    setQuery('');
    setPage(0);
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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="category-detail-page">
      <PageContent>
        <PageHeader />
        <PageBreadcrumbs />
        <CategoryStats item={items[0]} />
        <CategoryTabs />
        <CategoryToolbar />
        <CategoryBulkActions />
        {open && <CategoryExportDialog item={items[0]} onClose={handleClose} />}
        <Badge variant="secondary">Clear</Badge>
        <Icon size="small" />
        <MoneyAmount />
        {renderCount(3)}
        <input value={draft} onChange={handleDraftChange} />
        <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
        <button type="button" onClick={handleReset}>Reset</button>
        <button type="button" onClick={handleOpen}>Open</button>
        <dl className="details">
          <dt>Reject 1</dt>
          <dd>refresh</dd>
          <dt>Export 2</dt>
          <dd>print</dd>
          <dt>Download 3</dt>
          <dd>save</dd>
          <dt>Refresh 4</dt>
          <dd>delete</dd>
          <dt>Edit 5</dt>
          <dd>edit</dd>
          <dt>Share 6</dt>
          <dd>assign</dd>
          <dt>Reject 7</dt>
          <dd>filter</dd>
          <dt>Share 8</dt>
          <dd>clear</dd>
          <dt>Refresh 9</dt>
          <dd>save</dd>
          <dt>Save 10</dt>
          <dd>export</dd>
          <dt>Delete 11</dt>
          <dd>delete</dd>
          <dt>Send 12</dt>
          <dd>filter</dd>
          <dt>Approve 13</dt>
          <dd>download</dd>
          <dt>Import 14</dt>
          <dd>reject</dd>
          <dt>Apply 15</dt>
          <dd>clear</dd>
          <dt>Assign 16</dt>
          <dd>import</dd>
          <dt>Print 17</dt>
          <dd>archive</dd>
          <dt>Filter 18</dt>
          <dd>export</dd>
          <dt>Reject 19</dt>
          <dd>import</dd>
          <dt>Download 20</dt>
          <dd>assign</dd>
        </dl>
      </PageContent>
    </div>
  );
}
