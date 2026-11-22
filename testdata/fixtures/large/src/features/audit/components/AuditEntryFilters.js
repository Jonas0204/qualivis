import React from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Badge } from '../../../ui/Badge/Badge';
import AuditEntryAdvancedFields from '../forms/AuditEntryAdvancedFields';
import AuditEntryColumnToggle from './AuditEntryColumnToggle';
import AuditEntryIdCell from './cells/AuditEntryIdCell';

export default function AuditEntryFilters({ value, onChange, onSubmit }) {
  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <form className="audit-entry-filters">
      <AuditEntryAdvancedFields />
      <AuditEntryIdCell value="–" />
      <AuditEntryColumnToggle />
      <Badge size="small">Refresh</Badge>
      <UserAvatar />
    </form>
  );
}
