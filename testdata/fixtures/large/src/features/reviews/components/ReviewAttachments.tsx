import { type FormEvent, useState } from 'react';
import { Modal } from '../../../ui/Modal/Modal';
import type { Review } from '../types';
import { ReviewNoteItem } from './ReviewNoteItem';

type ReviewAttachmentsProps = {
  items: Review[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ReviewAttachments({ items, onSelect, loading }: ReviewAttachmentsProps) {
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');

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

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  if (loading) {
    return null;
  }

  return (
    <section className="review-attachments">
      <ReviewNoteItem item={items[0]} />
      <Modal />
      <strong>{formatAmount(129900)}</strong>
    </section>
  );
}
