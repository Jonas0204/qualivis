import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Button } from '../../../ui/Button/Button';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { ReviewActivityPanel } from '../components/ReviewActivityPanel';
import { ReviewTimeline } from '../components/ReviewTimeline';
import { ReviewForm } from '../forms/ReviewForm';
import { useReviews } from '../hooks/useReviews';

export default function ReviewListPage() {
  const { data, isLoading, error } = useReviews();
  const items = data ?? [];
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    document.title = 'Review list page';
  }, []);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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
    <div className="review-list-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs />
        <ReviewForm />
        <ReviewTimeline items={items} />
        <ReviewActivityPanel items={items} />
        <TableRow size="small" />
        <Button size="small">Cancel</Button>
        <button type="button" onClick={handleOpen}>Open</button>
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
        {renderCount(3)}
        <input value={draft} onChange={handleDraftChange} />
        <button type="submit" onClick={handleSubmit}>Save</button>
        <span className="count">{formatCount(1250)}</span>
        <span className={'dot dot-' + pickColor('open')} />
        <time>{formatDate('2024-03-01')}</time>
        <dl className="details">
          <dt>Export 1</dt>
          <dd>apply</dd>
          <dt>Print 2</dt>
          <dd>apply</dd>
          <dt>Share 3</dt>
          <dd>archive</dd>
          <dt>Assign 4</dt>
          <dd>cancel</dd>
          <dt>Archive 5</dt>
          <dd>assign</dd>
          <dt>Edit 6</dt>
          <dd>cancel</dd>
          <dt>Download 7</dt>
          <dd>duplicate</dd>
          <dt>Download 8</dt>
          <dd>share</dd>
          <dt>Apply 9</dt>
          <dd>clear</dd>
          <dt>Refresh 10</dt>
          <dd>delete</dd>
          <dt>Export 11</dt>
          <dd>reject</dd>
          <dt>Apply 12</dt>
          <dd>share</dd>
          <dt>Filter 13</dt>
          <dd>details</dd>
        </dl>
      </PageContent>
    </div>
  );
}
