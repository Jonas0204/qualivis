import { useEffect, useState } from 'react';
import { Tag } from '../../../ui/Tag/Tag';
import type { Customer } from '../types';

type CustomerNoteItemProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerNoteItem = ({ item, onSelect, compact }: CustomerNoteItemProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="customer-note-item">
      <Tag size="small">Assign</Tag>
      <button type="button" onClick={handleReset}>Reset</button>
    </article>
  );
};
