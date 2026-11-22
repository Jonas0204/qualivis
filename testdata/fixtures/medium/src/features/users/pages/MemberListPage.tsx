import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { CopyableId } from '../../../shared/components/CopyableId';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { Select } from '../../../ui/Select/Select';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { MemberActivityPanel } from '../components/MemberActivityPanel';
import { MemberFilters } from '../components/MemberFilters';
import { MemberStats } from '../components/MemberStats';
import { MemberTimeline } from '../components/MemberTimeline';
import { MemberForm } from '../forms/MemberForm';
import { MemberGeneralFields } from '../forms/MemberGeneralFields';
import { useMembers } from '../hooks/useMembers';

export default function MemberListPage() {
  const { data, isLoading, error } = useMembers();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    document.title = 'Member list page';
  }, []);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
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
    <div className="member-list-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs />
        <MemberActivityPanel items={items} />
        <MemberForm />
        <MemberTimeline items={items} />
        <MemberStats item={items[0]} />
        <MemberFilters />
        <MemberGeneralFields />
        <Select variant="ghost" />
        <TableRow variant="ghost" />
        <CopyableId title="Copyable id" />
        <DateRangeFilter title="Date range filter" />
        <span className={'dot dot-' + pickColor('open')} />
      </PageContent>
    </div>
  );
}
