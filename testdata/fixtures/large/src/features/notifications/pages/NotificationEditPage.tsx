import { type ChangeEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { ExportButton } from '../../../shared/components/ExportButton';
import { FilePreview } from '../../../shared/components/FilePreview';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { NotificationFilters } from '../components/NotificationFilters';
import { NotificationMetaList } from '../components/NotificationMetaList';
import { NotificationOverview } from '../components/NotificationOverview';
import { NotificationSidebar } from '../components/NotificationSidebar';
import { NotificationSummary } from '../components/NotificationSummary';
import { NotificationTable } from '../components/NotificationTable';
import { NotificationForm } from '../forms/NotificationForm';
import { useNotifications } from '../hooks/useNotifications';

export default function NotificationEditPage() {
  const { data, isLoading, error } = useNotifications();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  useEffect(() => {
    document.title = 'Notification edit page';
  }, []);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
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

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="notification-edit-page">
      <PageBreadcrumbs title="Page breadcrumbs" />
      <NotificationForm />
      {items.map(item => (
        <NotificationOverview key={item.id} item={item} />
      ))}
      <NotificationTable items={items} />
      <NotificationSidebar item={items[0]} />
      <NotificationFilters />
      {items.map(item => (
        <NotificationSummary key={item.id} item={item} />
      ))}
      <NotificationMetaList item={items[0]} />
      <TableCell variant="ghost" />
      <Badge>Approve</Badge>
      <Button variant="secondary">Filter</Button>
      <ExportButton />
      <FilePreview title="File preview" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <span className="count">{formatCount(1250)}</span>
      {renderCount(3)}
      <button type="button" onClick={handleReset}>Reset</button>
      <strong>{formatAmount(129900)}</strong>
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Send 1</dt>
        <dd>details</dd>
        <dt>Save 2</dt>
        <dd>apply</dd>
        <dt>Approve 3</dt>
        <dd>archive</dd>
        <dt>Approve 4</dt>
        <dd>approve</dd>
        <dt>Delete 5</dt>
        <dd>cancel</dd>
        <dt>Refresh 6</dt>
        <dd>details</dd>
        <dt>Details 7</dt>
        <dd>assign</dd>
        <dt>Clear 8</dt>
        <dd>duplicate</dd>
        <dt>Cancel 9</dt>
        <dd>download</dd>
        <dt>Assign 10</dt>
        <dd>delete</dd>
        <dt>Export 11</dt>
        <dd>apply</dd>
        <dt>Refresh 12</dt>
        <dd>clear</dd>
        <dt>Share 13</dt>
        <dd>refresh</dd>
        <dt>Duplicate 14</dt>
        <dd>import</dd>
        <dt>Approve 15</dt>
        <dd>duplicate</dd>
        <dt>Details 16</dt>
        <dd>share</dd>
        <dt>Reject 17</dt>
        <dd>duplicate</dd>
        <dt>Print 18</dt>
        <dd>save</dd>
        <dt>Details 19</dt>
        <dd>export</dd>
        <dt>Filter 20</dt>
        <dd>export</dd>
        <dt>Edit 21</dt>
        <dd>import</dd>
        <dt>Share 22</dt>
        <dd>assign</dd>
        <dt>Import 23</dt>
        <dd>download</dd>
        <dt>Archive 24</dt>
        <dd>import</dd>
      </dl>
    </div>
  );
}
