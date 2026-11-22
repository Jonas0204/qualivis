import { useEffect, useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { PageTitle } from '../../../shared/components/PageTitle';
import { Card } from '../../../ui/Card/Card';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { AppointmentActivityPanel } from '../components/AppointmentActivityPanel';
import { AppointmentDetailHeader } from '../components/AppointmentDetailHeader';
import { AppointmentSidebar } from '../components/AppointmentSidebar';
import { AppointmentImportDialog } from '../dialogs/AppointmentImportDialog';
import { useAppointments } from '../hooks/useAppointments';

export default function AppointmentDetailPage() {
  const { data, isLoading, error } = useAppointments();
  const items = data ?? [];
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Appointment detail page';
  }, []);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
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
    <div className="appointment-detail-page">
      <PageContent>
        <PageHeader />
        {items.map(item => (
          <AppointmentSidebar key={item.id} item={item} />
        ))}
        <AppointmentActivityPanel items={items} />
        <AppointmentDetailHeader item={items[0]} />
        {open && <AppointmentImportDialog item={items[0]} onClose={handleClose} />}
        <Card />
        <DropdownMenu />
        <PageTitle title="Page title" />
        <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
        <button type="submit" onClick={handleSubmit}>Save</button>
        <input value={draft} onChange={handleDraftChange} />
        <time>{formatDate('2024-03-01')}</time>
      </PageContent>
    </div>
  );
}
