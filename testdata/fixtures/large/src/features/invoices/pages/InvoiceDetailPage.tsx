import { useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Alert } from '../../../ui/Alert/Alert';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { InvoiceBulkActions } from '../components/InvoiceBulkActions';
import { InvoiceFilters } from '../components/InvoiceFilters';
import { InvoiceTable } from '../components/InvoiceTable';
import { useInvoices } from '../hooks/useInvoices';

export default function InvoiceDetailPage() {
  const { data, isLoading, error } = useInvoices();
  const items = data ?? [];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleClose = () => {
    setOpen(false);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="invoice-detail-page">
      <PageContent>
        <PageHeader title="Page header" />
        <InvoiceTable items={items} />
        <InvoiceFilters />
        <InvoiceBulkActions />
        <Alert size="small">Archive</Alert>
        <StatCard variant="ghost" />
        <button type="button" onClick={handleReset}>Reset</button>
      </PageContent>
    </div>
  );
}
