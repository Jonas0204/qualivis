import { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import type { Review } from '../types';
import { ReviewCommentItem } from './ReviewCommentItem';

type ReviewAttachmentItemProps = {
  item: Review;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ReviewAttachmentItem({ item, onSelect, compact }: ReviewAttachmentItemProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (!item) {
    return null;
  }

  return (
    <article className="review-attachment-item">
      <ReviewCommentItem item={item} />
      <Alert variant="secondary">Save</Alert>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
