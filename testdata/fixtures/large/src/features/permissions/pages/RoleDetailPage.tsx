import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { ActivityItem } from '../../../shared/components/ActivityItem';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { RoleActivityPanel } from '../components/RoleActivityPanel';
import { RoleBulkActions } from '../components/RoleBulkActions';
import { RoleTable } from '../components/RoleTable';
import { RoleTimeline } from '../components/RoleTimeline';
import { useRoles } from '../hooks/useRoles';

export default function RoleDetailPage() {
  const { data, isLoading, error } = useRoles();
  const items = data ?? [];
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    document.title = 'Role detail page';
  }, []);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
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

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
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

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  const handleClose = () => {
    setOpen(false);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="role-detail-page">
      <PageContent>
        <PageBreadcrumbs />
        <RoleBulkActions />
        <RoleTimeline items={items} />
        <RoleActivityPanel items={items} />
        <RoleTable items={items} />
        <Button>Details</Button>
        <Pagination variant="ghost" />
        <Badge variant="secondary">Download</Badge>
        <ActivityItem />
        <input value={draft} onChange={handleDraftChange} />
        <span className={'dot dot-' + pickColor('open')} />
        {renderEmpty()}
        <button type="button" onClick={handleNextPage}>Next</button>
        <button type="submit" onClick={handleSubmit}>Save</button>
        <time>{formatDate('2024-03-01')}</time>
        <dl className="details">
          <dt>Cancel 1</dt>
          <dd>archive</dd>
          <dt>Apply 2</dt>
          <dd>save</dd>
          <dt>Clear 3</dt>
          <dd>details</dd>
          <dt>Cancel 4</dt>
          <dd>edit</dd>
          <dt>Export 5</dt>
          <dd>archive</dd>
          <dt>Assign 6</dt>
          <dd>filter</dd>
          <dt>Apply 7</dt>
          <dd>refresh</dd>
          <dt>Send 8</dt>
          <dd>clear</dd>
          <dt>Import 9</dt>
          <dd>print</dd>
          <dt>Clear 10</dt>
          <dd>share</dd>
          <dt>Import 11</dt>
          <dd>print</dd>
          <dt>Approve 12</dt>
          <dd>cancel</dd>
          <dt>Archive 13</dt>
          <dd>duplicate</dd>
          <dt>Approve 14</dt>
          <dd>details</dd>
          <dt>Download 15</dt>
          <dd>save</dd>
          <dt>Approve 16</dt>
          <dd>print</dd>
          <dt>Reject 17</dt>
          <dd>assign</dd>
          <dt>Print 18</dt>
          <dd>approve</dd>
          <dt>Delete 19</dt>
          <dd>details</dd>
          <dt>Cancel 20</dt>
          <dd>print</dd>
        </dl>
      </PageContent>
    </div>
  );
}
