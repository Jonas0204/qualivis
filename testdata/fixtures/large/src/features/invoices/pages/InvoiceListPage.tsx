import { type FormEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { CurrencySelect } from '../../../shared/components/CurrencySelect';
import { Button } from '../../../ui/Button/Button';
import { InvoiceActivityPanel } from '../components/InvoiceActivityPanel';
import { InvoiceBulkActions } from '../components/InvoiceBulkActions';
import { InvoiceStats } from '../components/InvoiceStats';
import { InvoiceTabs } from '../components/InvoiceTabs';
import { useInvoices } from '../hooks/useInvoices';

export default function InvoiceListPage() {
  const { data, isLoading, error } = useInvoices();
  const items = data ?? [];
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    document.title = 'Invoice list page';
  }, []);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="invoice-list-page">
      <PageContent>
        <PageBreadcrumbs title="Page breadcrumbs" />
        <InvoiceTabs />
        {items.map(item => (
          <InvoiceStats key={item.id} item={item} />
        ))}
        <InvoiceBulkActions />
        <InvoiceActivityPanel items={items} />
        <Button variant="secondary">Duplicate</Button>
        <CurrencySelect />
        <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      </PageContent>
    </div>
  );
}
