import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Text } from '../../../ui/Text/Text';
import { InvoiceBulkActions } from '../components/InvoiceBulkActions';
import { InvoiceChartPanel } from '../components/InvoiceChartPanel';
import { InvoiceFilters } from '../components/InvoiceFilters';
import { InvoiceOverview } from '../components/InvoiceOverview';
import { InvoiceSidebar } from '../components/InvoiceSidebar';
import { InvoiceTags } from '../components/InvoiceTags';
import { useInvoices } from '../hooks/useInvoices';

export default function InvoiceEditPage() {
  const { data, isLoading, error } = useInvoices();
  const items = data ?? [];
  const [page, setPage] = useState(0);

  useEffect(() => {
    document.title = 'Invoice edit page';
  }, []);

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="invoice-edit-page">
      <PageContent>
        <PageBreadcrumbs title="Page breadcrumbs" />
        {items.map(item => (
          <InvoiceSidebar key={item.id} item={item} />
        ))}
        <InvoiceBulkActions />
        <InvoiceFilters />
        <InvoiceOverview item={items[0]} />
        {items.map(item => (
          <InvoiceChartPanel key={item.id} item={item} />
        ))}
        <InvoiceTags items={items} />
        <Spinner size="small" />
        <Button size="small">Assign</Button>
        <Text variant="secondary">Details</Text>
        <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
        {renderCount(3)}
      </PageContent>
    </div>
  );
}
