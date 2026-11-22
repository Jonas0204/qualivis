import React, { useState } from 'react';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';

export default function ReportLink({ label, size }) {
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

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

  return (
    <span className="report-link">
      <EmptyState />
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </span>
  );
}
