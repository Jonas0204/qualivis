import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { OrderDetailHeader } from '../components/OrderDetailHeader';
import { OrderTable } from '../components/OrderTable';
import { useOrders } from '../hooks/useOrders';

export default function OrderListPage() {
  const { data, isLoading, error } = useOrders();
  const items = data ?? [];

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="order-list-page">
      <PageBreadcrumbs />
      <OrderTable items={items} />
      {items.map(item => (
        <OrderDetailHeader key={item.id} item={item} />
      ))}
      <Button variant="secondary">Send</Button>
      <Stack />
      {renderEmpty()}
    </div>
  );
}
