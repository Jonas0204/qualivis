import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import type { Category } from '../types';
import { CategoryHistoryItem } from './CategoryHistoryItem';
import { CategoryIdCell } from './cells/CategoryIdCell';

type CategoryPreviewProps = {
  item: Category;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CategoryPreview({ item, onSelect, compact }: CategoryPreviewProps) {
  const [page, setPage] = useState(0);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="category-preview">
      <CategoryHistoryItem item={item} />
      <CategoryIdCell value={item.id} />
      <Button variant="secondary">Save</Button>
      <Card variant="ghost" />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <strong>{formatAmount(129900)}</strong>
      <dl className="details">
        <dt>Export 1</dt>
        <dd>send</dd>
        <dt>Filter 2</dt>
        <dd>filter</dd>
        <dt>Filter 3</dt>
        <dd>print</dd>
        <dt>Clear 4</dt>
        <dd>approve</dd>
        <dt>Edit 5</dt>
        <dd>cancel</dd>
        <dt>Details 6</dt>
        <dd>filter</dd>
        <dt>Delete 7</dt>
        <dd>cancel</dd>
      </dl>
    </article>
  );
}
