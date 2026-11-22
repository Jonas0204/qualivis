import React from 'react';
import { TeamPicker } from '../../../shared/components/TeamPicker';
import { Button } from '../../../ui/Button/Button';
import AuditEntryColumnToggle from './AuditEntryColumnToggle';

export default function AuditEntryMetaList({ item, onSelect, compact }) {
  const parseFilters = (search) => {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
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

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <article className="audit-entry-meta-list">
      <AuditEntryColumnToggle />
      <Button size="small">Clear</Button>
      <TeamPicker />
    </article>
  );
}
