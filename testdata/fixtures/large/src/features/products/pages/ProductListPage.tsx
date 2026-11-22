import { type FormEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { InfiniteList } from '../../../shared/components/InfiniteList';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { ProductDetailHeader } from '../components/ProductDetailHeader';
import { ProductOverview } from '../components/ProductOverview';
import { ProductTable } from '../components/ProductTable';
import { ProductExportDialog } from '../dialogs/ProductExportDialog';
import { ProductForm } from '../forms/ProductForm';
import { useProducts } from '../hooks/useProducts';

export default function ProductListPage() {
  const { data, isLoading, error } = useProducts();
  const items = data ?? [];
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Product list page';
  }, []);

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

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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
    <div className="product-list-page">
      <PageContent>
        <PageHeader />
        <PageBreadcrumbs title="Page breadcrumbs" />
        <ProductForm />
        <ProductTable items={items} />
        {items.map(item => (
          <ProductOverview key={item.id} item={item} />
        ))}
        {items.map(item => (
          <ProductDetailHeader key={item.id} item={item} />
        ))}
        {open && <ProductExportDialog item={items[0]} onClose={handleClose} />}
        <Pagination />
        <EmptyState variant="ghost" />
        <InfiniteList items={items} />
        <UserAvatar title="User avatar" />
        <span className={'dot dot-' + pickColor('open')} />
        <span className="count">{formatCount(1250)}</span>
        {renderEmpty()}
        <button type="button" onClick={handleOpen}>Open</button>
        <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
        <button type="submit" onClick={handleSubmit}>Save</button>
        <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
        <button type="button" onClick={handleReset}>Reset</button>
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
        <dl className="details">
          <dt>Filter 1</dt>
          <dd>refresh</dd>
          <dt>Delete 2</dt>
          <dd>approve</dd>
          <dt>Reject 3</dt>
          <dd>send</dd>
          <dt>Print 4</dt>
          <dd>save</dd>
          <dt>Refresh 5</dt>
          <dd>print</dd>
          <dt>Assign 6</dt>
          <dd>edit</dd>
          <dt>Share 7</dt>
          <dd>cancel</dd>
          <dt>Send 8</dt>
          <dd>assign</dd>
          <dt>Reject 9</dt>
          <dd>save</dd>
          <dt>Details 10</dt>
          <dd>edit</dd>
          <dt>Archive 11</dt>
          <dd>send</dd>
          <dt>Details 12</dt>
          <dd>details</dd>
          <dt>Delete 13</dt>
          <dd>save</dd>
          <dt>Import 14</dt>
          <dd>import</dd>
          <dt>Details 15</dt>
          <dd>share</dd>
          <dt>Assign 16</dt>
          <dd>import</dd>
          <dt>Import 17</dt>
          <dd>duplicate</dd>
          <dt>Print 18</dt>
          <dd>save</dd>
          <dt>Download 19</dt>
          <dd>download</dd>
          <dt>Import 20</dt>
          <dd>print</dd>
          <dt>Print 21</dt>
          <dd>duplicate</dd>
          <dt>Details 22</dt>
          <dd>approve</dd>
          <dt>Save 23</dt>
          <dd>download</dd>
          <dt>Save 24</dt>
          <dd>download</dd>
          <dt>Delete 25</dt>
          <dd>reject</dd>
          <dt>Filter 26</dt>
          <dd>assign</dd>
        </dl>
      </PageContent>
    </div>
  );
}
