import React, { useState } from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Icon } from '../../../ui/Icon/Icon';
import { RoleQuickView } from '../../permissions/dialogs/RoleQuickView';
import AuditEntryPriorityIcon from './AuditEntryPriorityIcon';
import AuditEntrySummary from './AuditEntrySummary';

export default function AuditEntrySidebar({ item, onSelect, compact }) {
  const [open, setOpen] = useState(false);

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleClose = () => {
    setOpen(false);
  };

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="audit-entry-sidebar">
      <AuditEntrySummary item={item} />
      <AuditEntryPriorityIcon label="Audit entry priority icon" />
      <DropdownMenu size="small" />
      <Icon />
      {open && <RoleQuickView item={item} onClose={handleClose} />}
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
