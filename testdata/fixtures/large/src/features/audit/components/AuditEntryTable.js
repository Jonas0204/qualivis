import React from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { IconButton } from '../../../ui/IconButton/IconButton';
import AuditEntryAdvancedFields from '../forms/AuditEntryAdvancedFields';
import AuditEntrySearchInput from '../forms/AuditEntrySearchInput';

export default function AuditEntryTable({ items, onSelect, loading }) {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const groupByStatus = (list) => {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="audit-entry-table">
      <AuditEntryAdvancedFields />
      <AuditEntrySearchInput />
      <Badge size="small">Save</Badge>
      <IconButton size="small" />
      {renderEmpty()}
    </section>
  );
}
