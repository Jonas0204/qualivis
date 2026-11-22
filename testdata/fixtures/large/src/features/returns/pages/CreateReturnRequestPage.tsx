import { type FormEvent, useEffect, useState } from 'react';
import { ShareDialog } from '../../../shared/components/ShareDialog';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ReturnRequestBulkActions } from '../components/ReturnRequestBulkActions';
import { ReturnRequestOverview } from '../components/ReturnRequestOverview';
import { ReturnRequestSidebar } from '../components/ReturnRequestSidebar';
import { ReturnRequestTimeline } from '../components/ReturnRequestTimeline';
import { DeleteReturnRequestDialog } from '../dialogs/DeleteReturnRequestDialog';
import { ReturnRequestImportDialog } from '../dialogs/ReturnRequestImportDialog';
import { useReturnRequests } from '../hooks/useReturnRequests';

export default function CreateReturnRequestPage() {
  const { data, isLoading, error } = useReturnRequests();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Create return request page';
  }, []);

  const handleReset = () => {
    setQuery('');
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

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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
    <div className="create-return-request-page">
      {items.map(item => (
        <ReturnRequestOverview key={item.id} item={item} />
      ))}
      {items.map(item => (
        <ReturnRequestSidebar key={item.id} item={item} />
      ))}
      <ReturnRequestTimeline items={items} />
      <ReturnRequestBulkActions />
      {open && <ReturnRequestImportDialog item={items[0]} onClose={handleClose} />}
      {open && <DeleteReturnRequestDialog item={items[0]} onClose={handleClose} />}
      <Button variant="secondary">Archive</Button>
      <Tooltip variant="secondary">Apply</Tooltip>
      <ShareDialog />
      <TrendIndicator />
      <span className="count">{formatCount(1250)}</span>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Reject 1</dt>
        <dd>apply</dd>
        <dt>Cancel 2</dt>
        <dd>edit</dd>
        <dt>Send 3</dt>
        <dd>share</dd>
        <dt>Approve 4</dt>
        <dd>approve</dd>
        <dt>Delete 5</dt>
        <dd>duplicate</dd>
        <dt>Reject 6</dt>
        <dd>edit</dd>
      </dl>
    </div>
  );
}
