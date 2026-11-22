import { useState } from 'react';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Warehouse } from '../types';
import { WarehouseHistoryItem } from './WarehouseHistoryItem';
import { WarehousePriorityIcon } from './WarehousePriorityIcon';
import { WarehouseTagChip } from './WarehouseTagChip';

type WarehouseCommentsProps = {
  items: Warehouse[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function WarehouseComments({ items, onSelect, loading }: WarehouseCommentsProps) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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

  if (loading) {
    return null;
  }

  return (
    <section className="warehouse-comments">
      <WarehousePriorityIcon label="Warehouse priority icon" />
      <WarehouseTagChip label="Warehouse tag chip" />
      <WarehouseHistoryItem item={items[0]} />
      <Tooltip variant="secondary">Send</Tooltip>
      <Spinner variant="ghost" />
      <dl className="details">
        <dt>Duplicate 1</dt>
        <dd>reject</dd>
        <dt>Edit 2</dt>
        <dd>assign</dd>
        <dt>Approve 3</dt>
        <dd>print</dd>
        <dt>Save 4</dt>
        <dd>cancel</dd>
      </dl>
    </section>
  );
}
