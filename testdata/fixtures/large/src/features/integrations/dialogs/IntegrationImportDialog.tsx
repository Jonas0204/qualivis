import { type ChangeEvent, useState } from 'react';
import { Select } from '../../../ui/Select/Select';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { Tag } from '../../../ui/Tag/Tag';
import { IntegrationStatusBadge } from '../components/IntegrationStatusBadge';
import { IntegrationTagChip } from '../components/IntegrationTagChip';
import type { Integration } from '../types';

type IntegrationImportDialogProps = {
  item: Integration;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function IntegrationImportDialog({ item, onClose, onConfirm }: IntegrationImportDialogProps) {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div role="dialog" className="integration-import-dialog">
      <IntegrationStatusBadge label="Integration status badge" />
      <IntegrationTagChip label="Integration tag chip" />
      <Tabs size="small" />
      <Tag size="small">Import</Tag>
      <Select variant="ghost" />
      <strong>{formatAmount(129900)}</strong>
      {renderEmpty()}
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
}
