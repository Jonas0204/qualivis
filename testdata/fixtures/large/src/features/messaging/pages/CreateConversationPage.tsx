import { type FormEvent, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ConversationBulkActions } from '../components/ConversationBulkActions';
import { ConversationChartPanel } from '../components/ConversationChartPanel';
import { ConversationFilters } from '../components/ConversationFilters';
import { ConversationRow } from '../components/ConversationRow';
import { ConversationTabs } from '../components/ConversationTabs';
import { useConversations } from '../hooks/useConversations';

export default function CreateConversationPage() {
  const { data, isLoading, error } = useConversations();
  const items = data ?? [];
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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
    <div className="create-conversation-page">
      <PageContent>
        <PageHeader />
        <PageBreadcrumbs />
        <ConversationBulkActions />
        <ConversationTabs />
        <ConversationFilters />
        <ConversationRow item={items[0]} />
        {items.map(item => (
          <ConversationChartPanel key={item.id} item={item} />
        ))}
        <IconButton size="small" />
        <TableCell size="small" />
        <Tooltip variant="secondary">Clear</Tooltip>
        <button type="button" onClick={handleNextPage}>Next</button>
        <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
        {renderCount(3)}
        <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
        <time>{formatDate('2024-03-01')}</time>
        <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
        <button type="submit" onClick={handleSubmit}>Save</button>
        <span className={'dot dot-' + pickColor('open')} />
        <dl className="details">
          <dt>Delete 1</dt>
          <dd>archive</dd>
          <dt>Refresh 2</dt>
          <dd>assign</dd>
          <dt>Edit 3</dt>
          <dd>print</dd>
          <dt>Archive 4</dt>
          <dd>share</dd>
          <dt>Assign 5</dt>
          <dd>edit</dd>
          <dt>Filter 6</dt>
          <dd>download</dd>
          <dt>Reject 7</dt>
          <dd>save</dd>
          <dt>Print 8</dt>
          <dd>archive</dd>
          <dt>Archive 9</dt>
          <dd>import</dd>
          <dt>Send 10</dt>
          <dd>details</dd>
          <dt>Apply 11</dt>
          <dd>apply</dd>
          <dt>Assign 12</dt>
          <dd>print</dd>
          <dt>Share 13</dt>
          <dd>approve</dd>
          <dt>Cancel 14</dt>
          <dd>details</dd>
          <dt>Clear 15</dt>
          <dd>filter</dd>
          <dt>Reject 16</dt>
          <dd>save</dd>
        </dl>
      </PageContent>
    </div>
  );
}
