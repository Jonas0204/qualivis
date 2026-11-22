import React, { useState } from 'react';
import { Card } from '../../../../ui/Card/Card';
import { Stack } from '../../../../ui/Stack/Stack';
import AuditEntryPriorityIcon from '../AuditEntryPriorityIcon';

const AuditEntryIdCell = ({ value }) => {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <span className="audit-entry-id-cell">
      <AuditEntryPriorityIcon label="Audit entry priority icon" />
      <Stack variant="ghost" />
      <Card variant="ghost" />
      {renderEmpty()}
      <input value={draft} onChange={handleDraftChange} />
    </span>
  );
};

export default AuditEntryIdCell;
