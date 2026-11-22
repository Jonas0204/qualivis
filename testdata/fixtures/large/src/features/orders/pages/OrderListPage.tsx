import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageHeader } from '../../../layout/PageHeader';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { Card } from '../../../ui/Card/Card';
import { Modal } from '../../../ui/Modal/Modal';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { OrderOverview } from '../components/OrderOverview';
import { OrderStats } from '../components/OrderStats';
import { OrderTimeline } from '../components/OrderTimeline';
import { OrderForm } from '../forms/OrderForm';
import { useOrders } from '../hooks/useOrders';

export default function OrderListPage() {
  const { data, isLoading, error } = useOrders();
  const items = data ?? [];
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'Order list page';
  }, []);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="order-list-page">
      <PageHeader title="Page header" />
      <PageBreadcrumbs />
      <OrderTimeline items={items} />
      {items.map(item => (
        <OrderStats key={item.id} item={item} />
      ))}
      {items.map(item => (
        <OrderOverview key={item.id} item={item} />
      ))}
      <OrderForm />
      <Modal variant="ghost" />
      <Spinner variant="ghost" />
      <Card size="small" />
      <MoneyAmount />
      <button type="button" onClick={handleNextPage}>Next</button>
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
}
