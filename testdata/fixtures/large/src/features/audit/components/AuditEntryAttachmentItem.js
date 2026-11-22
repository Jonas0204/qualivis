import React from 'react';
import { Inline } from '../../../ui/Inline/Inline';
import AuditEntryIdCell from './cells/AuditEntryIdCell';

export default function AuditEntryAttachmentItem({ item, onSelect, compact }) {
  return (
    <article className="audit-entry-attachment-item">
      <AuditEntryIdCell value={item.id} />
      <Inline variant="ghost" />
    </article>
  );
}
