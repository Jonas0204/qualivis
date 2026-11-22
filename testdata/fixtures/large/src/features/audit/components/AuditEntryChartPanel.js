import React, { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Icon } from '../../../ui/Icon/Icon';
import { Link } from '../../../ui/Link/Link';
import AuditEntrySearchInput from '../forms/AuditEntrySearchInput';
import AuditEntryAttachmentItem from './AuditEntryAttachmentItem';

export default function AuditEntryChartPanel({ item, onSelect, compact }) {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <article className="audit-entry-chart-panel">
      <AuditEntryAttachmentItem item={item} />
      <AuditEntrySearchInput />
      <Link>Refresh</Link>
      <Alert size="small">Save</Alert>
      <Icon size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
}
