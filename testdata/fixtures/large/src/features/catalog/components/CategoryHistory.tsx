import { useState } from 'react';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { Pagination } from '../../../ui/Pagination/Pagination';
import type { Category } from '../types';
import { CategoryAttachmentItem } from './CategoryAttachmentItem';
import { CategoryPriorityIcon } from './CategoryPriorityIcon';
import { CategoryTagChip } from './CategoryTagChip';

type CategoryHistoryProps = {
  items: Category[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const CategoryHistory = ({ items, onSelect, loading }: CategoryHistoryProps) => {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  if (loading) {
    return null;
  }

  return (
    <section className="category-history">
      <CategoryPriorityIcon label="Category priority icon" />
      <CategoryAttachmentItem item={items[0]} />
      <CategoryTagChip label="Category tag chip" />
      <KeyValueList />
      <Pagination variant="ghost" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      {renderEmpty()}
    </section>
  );
};
