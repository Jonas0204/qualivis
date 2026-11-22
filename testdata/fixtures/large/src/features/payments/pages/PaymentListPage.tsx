import { type ChangeEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Select } from '../../../ui/Select/Select';
import { PaymentActivityPanel } from '../components/PaymentActivityPanel';
import { PaymentDetailHeader } from '../components/PaymentDetailHeader';
import { PaymentOverview } from '../components/PaymentOverview';
import { PaymentTimeline } from '../components/PaymentTimeline';
import { PaymentForm } from '../forms/PaymentForm';
import { usePayments } from '../hooks/usePayments';

export default function PaymentListPage() {
  const { data, isLoading, error } = usePayments();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  useEffect(() => {
    document.title = 'Payment list page';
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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="payment-list-page">
      <PageContent>
        <PageHeader />
        <PageBreadcrumbs title="Page breadcrumbs" />
        <PaymentActivityPanel items={items} />
        <PaymentDetailHeader item={items[0]} />
        <PaymentForm />
        <PaymentTimeline items={items} />
        {items.map(item => (
          <PaymentOverview key={item.id} item={item} />
        ))}
        <Select variant="ghost" />
        {renderEmpty()}
        <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
        <input value={draft} onChange={handleDraftChange} />
        <dl className="details">
          <dt>Share 1</dt>
          <dd>filter</dd>
          <dt>Assign 2</dt>
          <dd>download</dd>
          <dt>Clear 3</dt>
          <dd>clear</dd>
          <dt>Download 4</dt>
          <dd>save</dd>
        </dl>
      </PageContent>
    </div>
  );
}
