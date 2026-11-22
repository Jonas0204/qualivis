import { useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import type { Product } from '../types';

type ProductCommentItemProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductCommentItem({ item, onSelect, compact }: ProductCommentItemProps) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (!item) {
    return null;
  }

  return (
    <article className="product-comment-item">
      <Stack />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </article>
  );
}
