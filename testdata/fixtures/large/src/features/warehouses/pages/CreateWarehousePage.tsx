import { type ChangeEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Card } from '../../../ui/Card/Card';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { WarehouseActivityPanel } from '../components/WarehouseActivityPanel';
import { WarehouseStats } from '../components/WarehouseStats';
import { WarehouseToolbar } from '../components/WarehouseToolbar';
import { WarehouseForm } from '../forms/WarehouseForm';
import { useWarehouses } from '../hooks/useWarehouses';

export default function CreateWarehousePage() {
  const { data, isLoading, error } = useWarehouses();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    document.title = 'Create warehouse page';
  }, []);

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="create-warehouse-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs />
        <WarehouseToolbar />
        <WarehouseActivityPanel items={items} />
        <WarehouseForm />
        {items.map(item => (
          <WarehouseStats key={item.id} item={item} />
        ))}
        <Tooltip variant="secondary">Clear</Tooltip>
        <StatCard />
        <Card variant="ghost" />
        <dl className="details">
          <dt>Refresh 1</dt>
          <dd>duplicate</dd>
          <dt>Cancel 2</dt>
          <dd>archive</dd>
          <dt>Apply 3</dt>
          <dd>share</dd>
          <dt>Save 4</dt>
          <dd>archive</dd>
          <dt>Duplicate 5</dt>
          <dd>refresh</dd>
          <dt>Duplicate 6</dt>
          <dd>print</dd>
          <dt>Cancel 7</dt>
          <dd>duplicate</dd>
        </dl>
      </PageContent>
    </div>
  );
}
