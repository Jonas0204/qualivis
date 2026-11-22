import React, { useState } from 'react';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Link } from '../../../ui/Link/Link';
import AuditEntryQuickView from '../dialogs/AuditEntryQuickView';
import AuditEntryGeneralFields from '../forms/AuditEntryGeneralFields';
import AuditEntrySearchInput from '../forms/AuditEntrySearchInput';
import AuditEntryMetaList from './AuditEntryMetaList';

export default function AuditEntryToolbar({ onAction, disabled }) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  return (
    <div role="toolbar" className="audit-entry-toolbar">
      <AuditEntryMetaList />
      {open && <AuditEntryQuickView onClose={handleClose} />}
      <AuditEntryGeneralFields />
      <AuditEntrySearchInput />
      <EmptyState variant="ghost" />
      <Link>Refresh</Link>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      {renderCount(3)}
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
