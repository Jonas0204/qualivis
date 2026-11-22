import { type ChangeEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { SubscriptionActivityPanel } from '../components/SubscriptionActivityPanel';
import { SubscriptionDetailHeader } from '../components/SubscriptionDetailHeader';
import { SubscriptionForm } from '../forms/SubscriptionForm';
import { useSubscriptions } from '../hooks/useSubscriptions';

export default function SubscriptionDetailPage() {
  const { data, isLoading, error } = useSubscriptions();
  const items = data ?? [];
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    document.title = 'Subscription detail page';
  }, []);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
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
    <div className="subscription-detail-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs title="Page breadcrumbs" />
        <SubscriptionForm />
        <SubscriptionActivityPanel items={items} />
        {items.map(item => (
          <SubscriptionDetailHeader key={item.id} item={item} />
        ))}
        <Button>Cancel</Button>
        <Card size="small" />
        <strong>{formatAmount(129900)}</strong>
        <input value={draft} onChange={handleDraftChange} />
        <dl className="details">
          <dt>Edit 1</dt>
          <dd>export</dd>
          <dt>Import 2</dt>
          <dd>apply</dd>
          <dt>Edit 3</dt>
          <dd>send</dd>
          <dt>Refresh 4</dt>
          <dd>print</dd>
        </dl>
      </PageContent>
    </div>
  );
}
