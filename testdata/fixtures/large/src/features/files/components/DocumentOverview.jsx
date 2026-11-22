import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { DocumentEmptyState } from './DocumentEmptyState';
import { DocumentTags } from './DocumentTags';

export const DocumentOverview = ({ item, onSelect, compact }) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const pickColor = (status) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const handleClose = () => {
    setOpen(false);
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

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="document-overview">
      <DocumentTags items={[item]} />
      <DocumentEmptyState label="Document empty state" />
      <Button size="small">Export</Button>
      <Badge>Export</Badge>
      <span className={'dot dot-' + pickColor('open')} />
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Duplicate 1</dt>
        <dd>export</dd>
        <dt>Delete 2</dt>
        <dd>print</dd>
        <dt>Edit 3</dt>
        <dd>reject</dd>
        <dt>Clear 4</dt>
        <dd>download</dd>
        <dt>Approve 5</dt>
        <dd>download</dd>
        <dt>Clear 6</dt>
        <dd>save</dd>
      </dl>
    </article>
  );
};
