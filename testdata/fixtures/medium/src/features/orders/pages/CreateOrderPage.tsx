import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Button } from '../../../ui/Button/Button';
import { OrderAttachments } from '../components/OrderAttachments';
import { OrderBulkActions } from '../components/OrderBulkActions';
import { OrderDetailHeader } from '../components/OrderDetailHeader';
import { OrderRow } from '../components/OrderRow';
import { OrderForm } from '../forms/OrderForm';
import { useOrders } from '../hooks/useOrders';

export default function CreateOrderPage() {
  const { data, isLoading, error } = useOrders();
  const items = data ?? [];

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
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
    <div className="create-order-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs title="Page breadcrumbs" />
        {items.map(item => (
          <OrderDetailHeader key={item.id} item={item} />
        ))}
        <OrderForm />
        <OrderBulkActions />
        <OrderAttachments items={items} />
        <OrderRow item={items[0]} />
        <Button variant="secondary">Edit</Button>
        <time>{formatDate('2024-03-01')}</time>
      </PageContent>
    </div>
  );
}
