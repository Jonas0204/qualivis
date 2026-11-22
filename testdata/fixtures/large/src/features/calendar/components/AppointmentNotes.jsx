import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { Heading } from '../../../ui/Heading/Heading';
import { Modal } from '../../../ui/Modal/Modal';
import { AppointmentSkeletonRow } from './AppointmentSkeletonRow';

export function AppointmentNotes({ items, onSelect, loading }) {
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (loading) {
    return null;
  }

  return (
    <section className="appointment-notes">
      <AppointmentSkeletonRow label="Appointment skeleton row" />
      <Modal size="small" />
      <Heading size="small">Assign</Heading>
      <Card size="small" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </section>
  );
}
