import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { MemberBulkActions } from '../components/MemberBulkActions';
import { MemberChartPanel } from '../components/MemberChartPanel';
import { MemberDetailHeader } from '../components/MemberDetailHeader';
import { MemberTimeline } from '../components/MemberTimeline';
import { MemberToolbar } from '../components/MemberToolbar';
import { useMembers } from '../hooks/useMembers';

export default function CreateMemberPage() {
  const { data, isLoading, error } = useMembers();
  const items = data ?? [];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    document.title = 'Create member page';
  }, []);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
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

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="create-member-page">
      <PageContent>
        <PageHeader />
        <PageBreadcrumbs />
        <MemberBulkActions />
        <MemberTimeline items={items} />
        <MemberDetailHeader item={items[0]} />
        <MemberToolbar />
        {items.map(item => (
          <MemberChartPanel key={item.id} item={item} />
        ))}
        <IconButton />
        <span className="count">{formatCount(1250)}</span>
        <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      </PageContent>
    </div>
  );
}
