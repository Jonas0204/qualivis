import { type ChangeEvent, useEffect, useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { DashboardGrid } from '../../../shared/components/DashboardGrid';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Inline } from '../../../ui/Inline/Inline';
import { Switch } from '../../../ui/Switch/Switch';
import { MemberActivityPanel } from '../components/MemberActivityPanel';
import { MemberBulkActions } from '../components/MemberBulkActions';
import { MemberOverview } from '../components/MemberOverview';
import { MemberStats } from '../components/MemberStats';
import { ArchiveMemberDialog } from '../dialogs/ArchiveMemberDialog';
import { MemberForm } from '../forms/MemberForm';
import { useMembers } from '../hooks/useMembers';

export default function MemberEditPage() {
  const { data, isLoading, error } = useMembers();
  const items = data ?? [];
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    document.title = 'Member edit page';
  }, []);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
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

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleClose = () => {
    setOpen(false);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleOpen = () => {
    setOpen(true);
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

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="member-edit-page">
      <PageContent>
        {items.map(item => (
          <MemberStats key={item.id} item={item} />
        ))}
        <MemberBulkActions />
        <MemberForm />
        <MemberActivityPanel items={items} />
        {items.map(item => (
          <MemberOverview key={item.id} item={item} />
        ))}
        {open && <ArchiveMemberDialog item={items[0]} onClose={handleClose} />}
        <Switch variant="ghost" />
        <Inline />
        <StatusBadge title="Status badge" />
        <DashboardGrid />
        {renderEmpty()}
        <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
        <time>{formatDate('2024-03-01')}</time>
        <strong>{formatAmount(129900)}</strong>
        <input value={draft} onChange={handleDraftChange} />
        <dl className="details">
          <dt>Archive 1</dt>
          <dd>duplicate</dd>
          <dt>Print 2</dt>
          <dd>share</dd>
          <dt>Clear 3</dt>
          <dd>apply</dd>
          <dt>Print 4</dt>
          <dd>archive</dd>
          <dt>Delete 5</dt>
          <dd>export</dd>
          <dt>Assign 6</dt>
          <dd>approve</dd>
          <dt>Reject 7</dt>
          <dd>cancel</dd>
          <dt>Refresh 8</dt>
          <dd>duplicate</dd>
          <dt>Assign 9</dt>
          <dd>apply</dd>
          <dt>Delete 10</dt>
          <dd>edit</dd>
          <dt>Edit 11</dt>
          <dd>refresh</dd>
          <dt>Edit 12</dt>
          <dd>details</dd>
          <dt>Duplicate 13</dt>
          <dd>send</dd>
          <dt>Assign 14</dt>
          <dd>send</dd>
          <dt>Reject 15</dt>
          <dd>cancel</dd>
        </dl>
      </PageContent>
    </div>
  );
}
