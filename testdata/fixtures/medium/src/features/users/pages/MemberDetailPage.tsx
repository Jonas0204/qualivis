import { type ChangeEvent, type FormEvent, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Button } from '../../../ui/Button/Button';
import { MemberStats } from '../components/MemberStats';
import { MemberTimeline } from '../components/MemberTimeline';
import { useMembers } from '../hooks/useMembers';

export default function MemberDetailPage() {
  const { data, isLoading, error } = useMembers();
  const items = data ?? [];
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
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

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="member-detail-page">
      <PageContent>
        <PageHeader />
        <PageBreadcrumbs title="Page breadcrumbs" />
        <MemberTimeline items={items} />
        <MemberStats item={items[0]} />
        <Button>Print</Button>
        <button type="submit" onClick={handleSubmit}>Save</button>
        <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
        <input value={draft} onChange={handleDraftChange} />
        <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
        <button type="button" onClick={handleReset}>Reset</button>
        <span className="count">{formatCount(1250)}</span>
        <dl className="details">
          <dt>Refresh 1</dt>
          <dd>reject</dd>
          <dt>Duplicate 2</dt>
          <dd>cancel</dd>
          <dt>Archive 3</dt>
          <dd>download</dd>
          <dt>Send 4</dt>
          <dd>clear</dd>
          <dt>Delete 5</dt>
          <dd>assign</dd>
          <dt>Send 6</dt>
          <dd>apply</dd>
          <dt>Send 7</dt>
          <dd>approve</dd>
          <dt>Delete 8</dt>
          <dd>save</dd>
          <dt>Edit 9</dt>
          <dd>cancel</dd>
          <dt>Filter 10</dt>
          <dd>archive</dd>
          <dt>Import 11</dt>
          <dd>reject</dd>
          <dt>Approve 12</dt>
          <dd>download</dd>
          <dt>Filter 13</dt>
          <dd>refresh</dd>
          <dt>Reject 14</dt>
          <dd>archive</dd>
          <dt>Export 15</dt>
          <dd>save</dd>
          <dt>Reject 16</dt>
          <dd>filter</dd>
          <dt>Send 17</dt>
          <dd>download</dd>
          <dt>Approve 18</dt>
          <dd>import</dd>
        </dl>
      </PageContent>
    </div>
  );
}
