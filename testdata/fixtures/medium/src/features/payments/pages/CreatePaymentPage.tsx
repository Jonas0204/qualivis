import { useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { KpiTile } from '../../../shared/components/KpiTile';
import { LastUpdated } from '../../../shared/components/LastUpdated';
import { Divider } from '../../../ui/Divider/Divider';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { PaymentFilters } from '../components/PaymentFilters';
import { PaymentSidebar } from '../components/PaymentSidebar';
import { PaymentStats } from '../components/PaymentStats';
import { PaymentTags } from '../components/PaymentTags';
import { PaymentToolbar } from '../components/PaymentToolbar';
import { PaymentExportDialog } from '../dialogs/PaymentExportDialog';
import { usePayments } from '../hooks/usePayments';

export default function CreatePaymentPage() {
  const { data, isLoading, error } = usePayments();
  const items = data ?? [];
  const [open, setOpen] = useState(false);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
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
    <div className="create-payment-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs />
        {items.map(item => (
          <PaymentStats key={item.id} item={item} />
        ))}
        <PaymentToolbar />
        {items.map(item => (
          <PaymentSidebar key={item.id} item={item} />
        ))}
        <PaymentFilters />
        {open && <PaymentExportDialog item={items[0]} onClose={handleClose} />}
        <PaymentTags items={items} />
        <IconButton variant="ghost" />
        <Divider variant="ghost" />
        <LastUpdated />
        <KpiTile />
      </PageContent>
    </div>
  );
}
