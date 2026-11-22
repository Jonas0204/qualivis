import { useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { Icon } from '../../../ui/Icon/Icon';
import { Stack } from '../../../ui/Stack/Stack';
import { MemberFilters } from '../components/MemberFilters';
import { MemberTable } from '../components/MemberTable';
import { MemberTabs } from '../components/MemberTabs';
import { MemberToolbar } from '../components/MemberToolbar';
import { useMembers } from '../hooks/useMembers';

export default function MemberDetailPage() {
  const { data, isLoading, error } = useMembers();
  const items = data ?? [];
  const [page, setPage] = useState(0);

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

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="member-detail-page">
      <PageBreadcrumbs />
      <MemberToolbar />
      <MemberFilters />
      <MemberTabs />
      <MemberTable items={items} />
      <Stack />
      <Icon size="small" />
    </div>
  );
}
