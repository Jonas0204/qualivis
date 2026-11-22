import { type ChangeEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { Button } from '../../../ui/Button/Button';
import { FormField } from '../../../ui/FormField/FormField';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { PriceListActivityPanel } from '../components/PriceListActivityPanel';
import { PriceListTabs } from '../components/PriceListTabs';
import { PriceListTimeline } from '../components/PriceListTimeline';
import { PriceListToolbar } from '../components/PriceListToolbar';
import { ArchivePriceListDialog } from '../dialogs/ArchivePriceListDialog';
import { usePriceLists } from '../hooks/usePriceLists';

export default function PriceListListPage() {
  const { data, isLoading, error } = usePriceLists();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Price list list page';
  }, []);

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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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
    <div className="price-list-list-page">
      <PageContent>
        <PageBreadcrumbs title="Page breadcrumbs" />
        <PriceListActivityPanel items={items} />
        <PriceListTabs />
        <PriceListToolbar />
        <PriceListTimeline items={items} />
        {open && <ArchivePriceListDialog item={items[0]} onClose={handleClose} />}
        <Button variant="secondary">Edit</Button>
        <Pagination size="small" />
        <FormField />
        <SyncStatus title="Sync status" />
        <PriorityBadge title="Priority badge" />
        <span className="count">{formatCount(1250)}</span>
        <input value={draft} onChange={handleDraftChange} />
        <button type="button" onClick={handleOpen}>Open</button>
      </PageContent>
    </div>
  );
}
