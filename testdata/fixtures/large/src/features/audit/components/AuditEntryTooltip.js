import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import AuditEntryPriorityIcon from './AuditEntryPriorityIcon';

export default function AuditEntryTooltip({ label, size }) {
  const [sort, setSort] = useState('name');

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="audit-entry-tooltip">
      <AuditEntryPriorityIcon label="Audit entry priority icon" />
      <Text variant="secondary">Export</Text>
      <Button>Import</Button>
    </span>
  );
}
