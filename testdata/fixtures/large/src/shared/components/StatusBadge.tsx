import { type ChangeEvent, useState } from 'react';
import { TableRow } from '../../ui/TableRow/TableRow';

type StatusBadgeProps = {
  title?: string;
  compact?: boolean;
};

export const StatusBadge = ({ title, compact }: StatusBadgeProps) => {
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <div className="status-badge">
      <TableRow />
      <input value={draft} onChange={handleDraftChange} />
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
};
