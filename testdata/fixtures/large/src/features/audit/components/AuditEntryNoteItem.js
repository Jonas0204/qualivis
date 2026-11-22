import React from 'react';
import { FormField } from '../../../ui/FormField/FormField';
import { RolePicker } from '../../permissions/forms/RolePicker';

export default function AuditEntryNoteItem({ item, onSelect, compact }) {
  if (!item) {
    return null;
  }

  return (
    <article className="audit-entry-note-item">
      <FormField size="small" />
      <RolePicker />
    </article>
  );
}
