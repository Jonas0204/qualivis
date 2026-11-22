import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Table } from '../../../ui/Table/Table';
import { OrderLink } from '../../orders/components/OrderLink';
import ReportNoteItem from './ReportNoteItem';

const ReportNotes = ({ items, onSelect, loading }) => {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="report-notes">
      <ReportNoteItem item={items[0]} />
      <Table size="small" />
      <EmptyState />
      <Button size="small">Duplicate</Button>
      <OrderLink label="Order link" />
      <input value={draft} onChange={handleDraftChange} />
    </section>
  );
};

export default ReportNotes;
