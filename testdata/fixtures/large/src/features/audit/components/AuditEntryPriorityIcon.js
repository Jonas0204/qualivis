import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';

export default function AuditEntryPriorityIcon({ label, size }) {
  return (
    <span className="audit-entry-priority-icon">
      <Divider variant="ghost" />
      <Button size="small">Filter</Button>
    </span>
  );
}
