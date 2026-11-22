import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { LastUpdated } from '../../../shared/components/LastUpdated';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { AppointmentActivityPanel } from '../components/AppointmentActivityPanel';
import { AppointmentFilters } from '../components/AppointmentFilters';
import { AppointmentOverview } from '../components/AppointmentOverview';
import { AppointmentTable } from '../components/AppointmentTable';
import { AppointmentTimeline } from '../components/AppointmentTimeline';
import { useAppointments } from '../hooks/useAppointments';

export default function AppointmentListPage() {
  const { data, isLoading, error } = useAppointments();
  const items = data ?? [];
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'Appointment list page';
  }, []);

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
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

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="appointment-list-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs />
        <AppointmentTable items={items} />
        <AppointmentActivityPanel items={items} />
        <AppointmentTimeline items={items} />
        <AppointmentFilters />
        {items.map(item => (
          <AppointmentOverview key={item.id} item={item} />
        ))}
        <StatCard />
        <LastUpdated />
      </PageContent>
    </div>
  );
}
