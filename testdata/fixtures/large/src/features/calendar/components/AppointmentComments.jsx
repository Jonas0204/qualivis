import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { AppointmentSearchInput } from '../forms/AppointmentSearchInput';
import { AppointmentStatusBadge } from './AppointmentStatusBadge';

export const AppointmentComments = ({ items, onSelect, loading }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  if (loading) {
    return null;
  }

  return (
    <section className="appointment-comments">
      <AppointmentStatusBadge label="Appointment status badge" />
      <AppointmentSearchInput />
      <EmptyState />
      <Button>Apply</Button>
    </section>
  );
};
