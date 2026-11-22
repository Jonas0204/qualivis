import React from 'react';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { Badge } from '../../../ui/Badge/Badge';
import { Card } from '../../../ui/Card/Card';
import AuditEntryHistoryItem from './AuditEntryHistoryItem';
import AuditEntryOwnerCell from './cells/AuditEntryOwnerCell';

export default function AuditEntryRow({ item, onSelect, compact }) {
  return (
    <article className="audit-entry-row">
      <AuditEntryHistoryItem item={item} />
      <AuditEntryOwnerCell value={item.id} />
      <Card variant="ghost" />
      <Badge variant="secondary">Import</Badge>
      <TrendIndicator />
    </article>
  );
}
