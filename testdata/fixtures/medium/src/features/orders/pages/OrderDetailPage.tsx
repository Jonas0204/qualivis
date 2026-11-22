import { useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Modal } from '../../../ui/Modal/Modal';
import { OrderBulkActions } from '../components/OrderBulkActions';
import { OrderDetailHeader } from '../components/OrderDetailHeader';
import { OrderOverview } from '../components/OrderOverview';
import { OrderTable } from '../components/OrderTable';
import { OrderTabs } from '../components/OrderTabs';
import { useOrders } from '../hooks/useOrders';

export default function OrderDetailPage() {
  const { data, isLoading, error } = useOrders();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="order-detail-page">
      <PageContent>
        <PageBreadcrumbs title="Page breadcrumbs" />
        <OrderTable items={items} />
        {items.map(item => (
          <OrderOverview key={item.id} item={item} />
        ))}
        <OrderDetailHeader item={items[0]} />
        <OrderTabs />
        <OrderBulkActions />
        <EmptyState variant="ghost" />
        <Modal variant="ghost" />
        <button type="button" onClick={handleNextPage}>Next</button>
      </PageContent>
    </div>
  );
}
