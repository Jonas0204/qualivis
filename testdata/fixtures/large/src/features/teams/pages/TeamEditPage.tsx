import { type ChangeEvent, type FormEvent, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { UserPicker } from '../../../shared/components/UserPicker';
import { Button } from '../../../ui/Button/Button';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { TeamBulkActions } from '../components/TeamBulkActions';
import { TeamNotes } from '../components/TeamNotes';
import { TeamOverview } from '../components/TeamOverview';
import { TeamSidebar } from '../components/TeamSidebar';
import { TeamTable } from '../components/TeamTable';
import { TeamTabs } from '../components/TeamTabs';
import { TeamImportDialog } from '../dialogs/TeamImportDialog';
import { useTeams } from '../hooks/useTeams';

export default function TeamEditPage() {
  const { data, isLoading, error } = useTeams();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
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

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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
    <div className="team-edit-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs />
        <TeamTabs />
        {items.map(item => (
          <TeamOverview key={item.id} item={item} />
        ))}
        <TeamSidebar item={items[0]} />
        <TeamTable items={items} />
        <TeamBulkActions />
        <TeamNotes items={items} />
        {open && <TeamImportDialog item={items[0]} onClose={handleClose} />}
        <Tooltip variant="secondary">Approve</Tooltip>
        <Button>Assign</Button>
        <Tabs variant="ghost" />
        <UserPicker title="User picker" />
        <RelativeTime />
        <button type="submit" onClick={handleSubmit}>Save</button>
        <time>{formatDate('2024-03-01')}</time>
        {renderCount(3)}
        <span className={'dot dot-' + pickColor('open')} />
        <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
        <button type="button" onClick={handleNextPage}>Next</button>
        <dl className="details">
          <dt>Apply 1</dt>
          <dd>save</dd>
          <dt>Save 2</dt>
          <dd>send</dd>
          <dt>Duplicate 3</dt>
          <dd>refresh</dd>
          <dt>Share 4</dt>
          <dd>details</dd>
          <dt>Send 5</dt>
          <dd>duplicate</dd>
          <dt>Refresh 6</dt>
          <dd>download</dd>
          <dt>Import 7</dt>
          <dd>reject</dd>
          <dt>Print 8</dt>
          <dd>filter</dd>
          <dt>Duplicate 9</dt>
          <dd>reject</dd>
          <dt>Apply 10</dt>
          <dd>clear</dd>
          <dt>Import 11</dt>
          <dd>details</dd>
          <dt>Duplicate 12</dt>
          <dd>download</dd>
          <dt>Delete 13</dt>
          <dd>assign</dd>
          <dt>Import 14</dt>
          <dd>download</dd>
          <dt>Reject 15</dt>
          <dd>print</dd>
          <dt>Edit 16</dt>
          <dd>send</dd>
        </dl>
      </PageContent>
    </div>
  );
}
