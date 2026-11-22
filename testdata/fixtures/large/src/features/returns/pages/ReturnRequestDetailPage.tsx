import { useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageHeader } from '../../../layout/PageHeader';
import { CommentBox } from '../../../shared/components/CommentBox';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ReturnRequestBulkActions } from '../components/ReturnRequestBulkActions';
import { ReturnRequestFilters } from '../components/ReturnRequestFilters';
import { ReturnRequestSidebar } from '../components/ReturnRequestSidebar';
import { ReturnRequestStats } from '../components/ReturnRequestStats';
import { ReturnRequestToolbar } from '../components/ReturnRequestToolbar';
import { useReturnRequests } from '../hooks/useReturnRequests';

export default function ReturnRequestDetailPage() {
  const { data, isLoading, error } = useReturnRequests();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="return-request-detail-page">
      <PageHeader title="Page header" />
      <PageBreadcrumbs title="Page breadcrumbs" />
      <ReturnRequestFilters />
      <ReturnRequestSidebar item={items[0]} />
      {items.map(item => (
        <ReturnRequestStats key={item.id} item={item} />
      ))}
      <ReturnRequestBulkActions />
      <ReturnRequestToolbar />
      <Tooltip variant="secondary">Print</Tooltip>
      <Skeleton size="small" />
      <UserAvatar />
      <CommentBox />
      <time>{formatDate('2024-03-01')}</time>
      {renderEmpty()}
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </div>
  );
}
