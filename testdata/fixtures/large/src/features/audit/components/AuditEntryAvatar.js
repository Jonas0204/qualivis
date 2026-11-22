import React, { useEffect, useState } from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import AuditEntryTooltip from './AuditEntryTooltip';

export default function AuditEntryAvatar({ label, size }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <span className="audit-entry-avatar">
      <AuditEntryTooltip label="Audit entry tooltip" />
      <DropdownMenu />
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
}
