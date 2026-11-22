import { useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { PaymentFilters } from '../components/PaymentFilters';
import { PaymentSidebar } from '../components/PaymentSidebar';
import { PaymentStats } from '../components/PaymentStats';
import { PaymentToolbar } from '../components/PaymentToolbar';
import { PaymentExportDialog } from '../dialogs/PaymentExportDialog';
import { usePayments } from '../hooks/usePayments';

export default function PaymentListPage() {
  const { data, isLoading, error } = usePayments();
  const items = data ?? [];
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="payment-list-page">
      <PageContent>
        <PageHeader />
        {items.map(item => (
          <PaymentStats key={item.id} item={item} />
        ))}
        <PaymentToolbar />
        {items.map(item => (
          <PaymentSidebar key={item.id} item={item} />
        ))}
        <PaymentFilters />
        {open && <PaymentExportDialog item={items[0]} onClose={handleClose} />}
        <Button size="small">Import</Button>
        <UserAvatar />
        <time>{formatDate('2024-03-01')}</time>
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
        <button type="button" onClick={handleOpen}>Open</button>
      </PageContent>
    </div>
  );
}
