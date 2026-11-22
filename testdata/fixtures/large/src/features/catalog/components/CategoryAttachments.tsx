import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import type { Category } from '../types';
import { CategoryTagChip } from './CategoryTagChip';

type CategoryAttachmentsProps = {
  items: Category[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function CategoryAttachments({ items, onSelect, loading }: CategoryAttachmentsProps) {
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

  if (loading) {
    return null;
  }

  return (
    <section className="category-attachments">
      <CategoryTagChip label="Category tag chip" />
      <Button size="small">Download</Button>
      <Badge variant="secondary">Refresh</Badge>
      <Stack size="small" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </section>
  );
}
