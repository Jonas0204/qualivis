import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Divider } from '../../../ui/Divider/Divider';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import type { Review } from '../types';
import { ReviewDateCell } from './cells/ReviewDateCell';

type ReviewCardProps = {
  item: Review;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ReviewCard({ item, onSelect, compact }: ReviewCardProps) {
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="review-card">
      <ReviewDateCell value={item.id} />
      <KeyValueList />
      <Divider />
      <Badge variant="secondary">Duplicate</Badge>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </article>
  );
}
