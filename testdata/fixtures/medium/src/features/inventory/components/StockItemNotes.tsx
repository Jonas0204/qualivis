import { type FormEvent, useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { StockItem } from '../types';
import { StockItemCommentItem } from './StockItemCommentItem';
import { StockItemTagChip } from './StockItemTagChip';

type StockItemNotesProps = {
  items: StockItem[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const StockItemNotes = ({ items, onSelect, loading }: StockItemNotesProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (loading) {
    return null;
  }

  return (
    <section className="stock-item-notes">
      <StockItemTagChip label="Stock item tag chip" />
      {items.map(item => (
        <StockItemCommentItem key={item.id} item={item} />
      ))}
      <StatCard size="small" />
      <Tooltip variant="secondary">Delete</Tooltip>
      <UserAvatar title="User avatar" />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </section>
  );
};
