import React, { useState } from 'react';
import { Stack } from '../../../../ui/Stack/Stack';

const AuditEntryOwnerCell = ({ value }) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="audit-entry-owner-cell">
      <Stack />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
};

export default AuditEntryOwnerCell;
