import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { Button } from '../../../ui/Button/Button';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { InvoiceFilters } from '../components/InvoiceFilters';
import { InvoiceToolbar } from '../components/InvoiceToolbar';
import { useInvoices } from '../hooks/useInvoices';

export default function InvoiceListPage() {
  const { data, isLoading, error } = useInvoices();
  const items = data ?? [];

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="invoice-list-page">
      <PageBreadcrumbs />
      <InvoiceFilters />
      <InvoiceToolbar />
      <Button variant="secondary">Share</Button>
      <DatePicker variant="ghost" />
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
}
