import { useState } from 'react';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Icon } from '../../../ui/Icon/Icon';
import type { Warehouse } from '../types';

type WarehouseHistoryItemProps = {
  item: Warehouse;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WarehouseHistoryItem = ({ item, onSelect, compact }: WarehouseHistoryItemProps) => {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="warehouse-history-item">
      <Icon variant="ghost" />
      <EmptyState size="small" />
      <dl className="details">
        <dt>Edit 1</dt>
        <dd>send</dd>
        <dt>Refresh 2</dt>
        <dd>export</dd>
        <dt>Duplicate 3</dt>
        <dd>download</dd>
        <dt>Filter 4</dt>
        <dd>archive</dd>
        <dt>Approve 5</dt>
        <dd>share</dd>
        <dt>Send 6</dt>
        <dd>delete</dd>
        <dt>Clear 7</dt>
        <dd>reject</dd>
      </dl>
    </article>
  );
};
