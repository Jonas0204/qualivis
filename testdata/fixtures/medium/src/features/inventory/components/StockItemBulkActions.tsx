import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { Select } from '../../../ui/Select/Select';
import { StockItemAttachmentItem } from './StockItemAttachmentItem';
import { StockItemEmptyState } from './StockItemEmptyState';
import { StockItemTagChip } from './StockItemTagChip';

type StockItemBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const StockItemBulkActions = ({ onAction, disabled }: StockItemBulkActionsProps) => {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const pickColor = (status: string) => {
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

  return (
    <div role="toolbar" className="stock-item-bulk-actions">
      <StockItemEmptyState label="Stock item empty state" />
      <StockItemAttachmentItem />
      <StockItemTagChip label="Stock item tag chip" />
      <Select variant="ghost" />
      <Card />
      <time>{formatDate('2024-03-01')}</time>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <span className={'dot dot-' + pickColor('open')} />
      <dl className="details">
        <dt>Print 1</dt>
        <dd>filter</dd>
        <dt>Archive 2</dt>
        <dd>edit</dd>
        <dt>Assign 3</dt>
        <dd>apply</dd>
        <dt>Save 4</dt>
        <dd>cancel</dd>
        <dt>Print 5</dt>
        <dd>details</dd>
        <dt>Import 6</dt>
        <dd>assign</dd>
        <dt>Edit 7</dt>
        <dd>edit</dd>
        <dt>Send 8</dt>
        <dd>cancel</dd>
      </dl>
    </div>
  );
};
