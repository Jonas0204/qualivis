import { useEffect, useState } from 'react';
import { PageHeader } from '../../../layout/PageHeader';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { QrCode } from '../../../shared/components/QrCode';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { AppointmentBulkActions } from '../components/AppointmentBulkActions';
import { AppointmentFilters } from '../components/AppointmentFilters';
import { AppointmentTable } from '../components/AppointmentTable';
import { AppointmentTags } from '../components/AppointmentTags';
import { AppointmentTimeline } from '../components/AppointmentTimeline';
import { AppointmentQuickView } from '../dialogs/AppointmentQuickView';
import { useAppointments } from '../hooks/useAppointments';

export default function AppointmentEditPage() {
  const { data, isLoading, error } = useAppointments();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Appointment edit page';
  }, []);

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const groupByStatus = (list) => {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const parseFilters = (search) => {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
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
    <div className="appointment-edit-page">
      <PageHeader />
      <AppointmentTimeline items={items} />
      <AppointmentFilters />
      <AppointmentTable items={items} />
      <AppointmentBulkActions />
      {open && <AppointmentQuickView item={items[0]} onClose={handleClose} />}
      <AppointmentTags items={items} />
      <Icon variant="ghost" />
      <Button size="small">Assign</Button>
      <Tabs />
      <QrCode />
      <DateRangeFilter title="Date range filter" />
      <button type="button" onClick={handleReset}>Reset</button>
      {renderEmpty()}
      {renderCount(3)}
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Duplicate 1</dt>
        <dd>export</dd>
        <dt>Clear 2</dt>
        <dd>filter</dd>
        <dt>Download 3</dt>
        <dd>export</dd>
        <dt>Save 4</dt>
        <dd>reject</dd>
        <dt>Refresh 5</dt>
        <dd>send</dd>
        <dt>Download 6</dt>
        <dd>delete</dd>
        <dt>Print 7</dt>
        <dd>cancel</dd>
        <dt>Approve 8</dt>
        <dd>print</dd>
      </dl>
    </div>
  );
}
