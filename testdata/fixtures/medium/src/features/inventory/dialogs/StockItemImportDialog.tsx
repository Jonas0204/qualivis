import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Switch } from '../../../ui/Switch/Switch';
import { StockItemAvatar } from '../components/StockItemAvatar';
import { StockItemTagChip } from '../components/StockItemTagChip';
import type { StockItem } from '../types';

type StockItemImportDialogProps = {
  item: StockItem;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const StockItemImportDialog = ({ item, onClose, onConfirm }: StockItemImportDialogProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleOpen = () => {
    setOpen(true);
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

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="stock-item-import-dialog">
      <StockItemTagChip label="Stock item tag chip" />
      <StockItemAvatar label="Stock item avatar" />
      <Switch />
      <UserAvatar />
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Archive 1</dt>
        <dd>cancel</dd>
        <dt>Clear 2</dt>
        <dd>reject</dd>
        <dt>Archive 3</dt>
        <dd>cancel</dd>
        <dt>Export 4</dt>
        <dd>assign</dd>
      </dl>
    </div>
  );
};
