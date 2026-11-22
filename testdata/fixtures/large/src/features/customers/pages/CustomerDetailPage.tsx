import { useEffect, useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { CustomerBulkActions } from '../components/CustomerBulkActions';
import { CustomerDetailHeader } from '../components/CustomerDetailHeader';
import { CustomerEmptyState } from '../components/CustomerEmptyState';
import { CustomerSidebar } from '../components/CustomerSidebar';
import { CustomerTable } from '../components/CustomerTable';
import { useCustomers } from '../hooks/useCustomers';

export default function CustomerDetailPage() {
  const { data, isLoading, error } = useCustomers();
  const items = data ?? [];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Customer detail page';
  }, []);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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
    <div className="customer-detail-page">
      <PageContent>
        {items.map(item => (
          <CustomerSidebar key={item.id} item={item} />
        ))}
        <CustomerBulkActions />
        <CustomerTable items={items} />
        {items.map(item => (
          <CustomerDetailHeader key={item.id} item={item} />
        ))}
        <CustomerEmptyState label="Customer empty state" />
        <Spinner />
        <UserAvatar />
        {renderEmpty()}
        <span className={'dot dot-' + pickColor('open')} />
        <button type="button" onClick={handleOpen}>Open</button>
      </PageContent>
    </div>
  );
}
