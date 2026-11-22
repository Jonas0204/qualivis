import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { ReviewNoteItem } from './ReviewNoteItem';

type ReviewSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ReviewSkeletonRow({ label, size }: ReviewSkeletonRowProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <span className="review-skeleton-row">
      <ReviewNoteItem />
      <Button variant="secondary">Import</Button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </span>
  );
}
