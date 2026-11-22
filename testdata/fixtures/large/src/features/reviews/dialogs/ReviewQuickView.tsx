import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { ReviewSortSelect } from '../components/ReviewSortSelect';
import { ReviewSearchInput } from '../forms/ReviewSearchInput';
import type { Review } from '../types';

type ReviewQuickViewProps = {
  item: Review;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ReviewQuickView = ({ item, onClose, onConfirm }: ReviewQuickViewProps) => {
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <div role="dialog" className="review-quick-view">
      <ReviewSortSelect />
      <ReviewSearchInput />
      <Avatar variant="ghost" />
      <time>{formatDate('2024-03-01')}</time>
      <input value={draft} onChange={handleDraftChange} />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </div>
  );
};
