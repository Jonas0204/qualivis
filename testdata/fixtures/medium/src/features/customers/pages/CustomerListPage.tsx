import { useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { DateLabel } from '../../../shared/components/DateLabel';
import { Button } from '../../../ui/Button/Button';
import { Select } from '../../../ui/Select/Select';
import { CustomerSidebar } from '../components/CustomerSidebar';
import { CustomerTimeline } from '../components/CustomerTimeline';
import { useCustomers } from '../hooks/useCustomers';

export default function CustomerListPage() {
  const { data, isLoading, error } = useCustomers();
  const items = data ?? [];
  const [sort, setSort] = useState('name');

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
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
    <div className="customer-list-page">
      <PageContent>
        <CustomerSidebar item={items[0]} />
        <CustomerTimeline items={items} />
        <Button size="small">Assign</Button>
        <Select />
        <DateLabel />
        {renderCount(3)}
        <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      </PageContent>
    </div>
  );
}
