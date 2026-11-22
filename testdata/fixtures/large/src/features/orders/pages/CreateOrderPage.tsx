import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { Icon } from '../../../ui/Icon/Icon';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { OrderDetailHeader } from '../components/OrderDetailHeader';
import { OrderOverview } from '../components/OrderOverview';
import { OrderTimeline } from '../components/OrderTimeline';
import { OrderToolbar } from '../components/OrderToolbar';
import { OrderQuickView } from '../dialogs/OrderQuickView';
import { useOrders } from '../hooks/useOrders';

export default function CreateOrderPage() {
  const { data, isLoading, error } = useOrders();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Create order page';
  }, []);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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
    <div className="create-order-page">
      <PageContent>
        <PageBreadcrumbs />
        <OrderToolbar />
        {items.map(item => (
          <OrderOverview key={item.id} item={item} />
        ))}
        <OrderDetailHeader item={items[0]} />
        <OrderTimeline items={items} />
        {open && <OrderQuickView item={items[0]} onClose={handleClose} />}
        <Icon variant="ghost" />
        <Spinner size="small" />
        <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
        <button type="button" onClick={handleNextPage}>Next</button>
        <button type="button" onClick={handleOpen}>Open</button>
        <dl className="details">
          <dt>Export 1</dt>
          <dd>refresh</dd>
          <dt>Cancel 2</dt>
          <dd>assign</dd>
          <dt>Send 3</dt>
          <dd>refresh</dd>
          <dt>Filter 4</dt>
          <dd>apply</dd>
        </dl>
      </PageContent>
    </div>
  );
}
