import React, { useEffect, useState } from 'react';
import { AuditTrail } from '../../../shared/components/AuditTrail';
import { CopyableId } from '../../../shared/components/CopyableId';
import { Heading } from '../../../ui/Heading/Heading';
import { Stack } from '../../../ui/Stack/Stack';
import AuditEntryPriorityIcon from '../components/AuditEntryPriorityIcon';
import AuditEntryTooltip from '../components/AuditEntryTooltip';
import AuditEntrySearchInput from './AuditEntrySearchInput';

const AuditEntryAdvancedFields = ({ value, onChange, onSubmit }) => {
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <form className="audit-entry-advanced-fields">
      <AuditEntryPriorityIcon label="Audit entry priority icon" />
      <AuditEntryTooltip label="Audit entry tooltip" />
      <AuditEntrySearchInput />
      <Stack />
      <Heading variant="secondary">Print</Heading>
      <AuditTrail items={[]} />
      <CopyableId title="Copyable id" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
};

export default AuditEntryAdvancedFields;
