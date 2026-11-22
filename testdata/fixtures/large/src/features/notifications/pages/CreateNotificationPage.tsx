import { type FormEvent, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { NotificationSidebar } from '../components/NotificationSidebar';
import { NotificationTable } from '../components/NotificationTable';
import { NotificationTags } from '../components/NotificationTags';
import { NotificationExportDialog } from '../dialogs/NotificationExportDialog';
import { useNotifications } from '../hooks/useNotifications';

export default function CreateNotificationPage() {
  const { data, isLoading, error } = useNotifications();
  const items = data ?? [];
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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
    <div className="create-notification-page">
      <PageBreadcrumbs />
      <NotificationTable items={items} />
      <NotificationSidebar item={items[0]} />
      <NotificationTags items={items} />
      {open && <NotificationExportDialog item={items[0]} onClose={handleClose} />}
      <TableCell size="small" />
      <SyncStatus title="Sync status" />
      <DateRangeFilter />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </div>
  );
}
