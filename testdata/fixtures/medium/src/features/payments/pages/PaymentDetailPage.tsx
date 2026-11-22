import { useEffect, useState } from 'react';
import { PageHeader } from '../../../layout/PageHeader';
import { EntityLink } from '../../../shared/components/EntityLink';
import { VirtualTable } from '../../../shared/components/VirtualTable';
import { Card } from '../../../ui/Card/Card';
import { PaymentSidebar } from '../components/PaymentSidebar';
import { PaymentTable } from '../components/PaymentTable';
import { PaymentAdvancedFields } from '../forms/PaymentAdvancedFields';
import { PaymentForm } from '../forms/PaymentForm';
import { usePayments } from '../hooks/usePayments';

export default function PaymentDetailPage() {
  const { data, isLoading, error } = usePayments();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    document.title = 'Payment detail page';
  }, []);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="payment-detail-page">
      <PageHeader title="Page header" />
      <PaymentTable items={items} />
      {items.map(item => (
        <PaymentSidebar key={item.id} item={item} />
      ))}
      <PaymentForm />
      <PaymentAdvancedFields />
      <Card variant="ghost" />
      <EntityLink title="Entity link" />
      <VirtualTable items={items} />
    </div>
  );
}
