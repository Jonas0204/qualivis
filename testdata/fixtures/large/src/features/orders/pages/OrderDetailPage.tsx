import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { Barcode } from '../../../shared/components/Barcode';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Modal } from '../../../ui/Modal/Modal';
import { OrderDetailHeader } from '../components/OrderDetailHeader';
import { OrderOverview } from '../components/OrderOverview';
import { OrderStats } from '../components/OrderStats';
import { OrderTimeline } from '../components/OrderTimeline';
import { OrderForm } from '../forms/OrderForm';
import { useOrders } from '../hooks/useOrders';

export default function OrderDetailPage() {
  const { data, isLoading, error } = useOrders();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Order detail page';
  }, []);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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
        <PageBreadcrumbs />
        {items.map(item => (
          <OrderOverview key={item.id} item={item} />
        ))}
        <OrderTimeline items={items} />
        <OrderForm />
        <OrderStats item={items[0]} />
        {items.map(item => (
          <OrderDetailHeader key={item.id} item={item} />
        ))}
        <Button>Send</Button>
        <Modal size="small" />
        <UserAvatar title="User avatar" />
        <Barcode title="Barcode" />
        <dl className="details">
          <dt>Delete 1</dt>
          <dd>filter</dd>
          <dt>Clear 2</dt>
          <dd>approve</dd>
          <dt>Send 3</dt>
          <dd>share</dd>
          <dt>Delete 4</dt>
          <dd>delete</dd>
          <dt>Save 5</dt>
          <dd>reject</dd>
        </dl>
      </PageContent>
    </div>
  );
}
