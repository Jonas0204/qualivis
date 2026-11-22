import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { OrderActivityPanel } from '../components/OrderActivityPanel';
import { OrderCard } from '../components/OrderCard';
import { OrderOverview } from '../components/OrderOverview';
import { ArchiveOrderDialog } from '../dialogs/ArchiveOrderDialog';
import { OrderForm } from '../forms/OrderForm';
import { useOrders } from '../hooks/useOrders';

export default function OrderEditPage() {
  const { data, isLoading, error } = useOrders();
  const items = data ?? [];
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Order edit page';
  }, []);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="order-edit-page">
      <PageContent>
        <PageHeader />
        <PageBreadcrumbs title="Page breadcrumbs" />
        <OrderForm />
        <OrderActivityPanel items={items} />
        {items.map(item => (
          <OrderOverview key={item.id} item={item} />
        ))}
        {open && <ArchiveOrderDialog item={items[0]} onClose={handleClose} />}
        {items.map(item => (
          <OrderCard key={item.id} item={item} />
        ))}
        <Button variant="secondary">Archive</Button>
        <StatCard />
        <DropdownMenu />
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
        {renderCount(3)}
        <button type="button" onClick={handleReset}>Reset</button>
        <button type="button" onClick={handleOpen}>Open</button>
        <dl className="details">
          <dt>Download 1</dt>
          <dd>delete</dd>
          <dt>Refresh 2</dt>
          <dd>refresh</dd>
          <dt>Cancel 3</dt>
          <dd>edit</dd>
          <dt>Print 4</dt>
          <dd>save</dd>
          <dt>Download 5</dt>
          <dd>details</dd>
          <dt>Clear 6</dt>
          <dd>edit</dd>
        </dl>
      </PageContent>
    </div>
  );
}
