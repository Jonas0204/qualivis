import { useState } from 'react';
import { ErrorBoundaryFallback } from '../../../shared/components/ErrorBoundaryFallback';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Icon } from '../../../ui/Icon/Icon';
import { ReviewImportDialog } from '../dialogs/ReviewImportDialog';
import type { Review } from '../types';
import { ReviewRow } from './ReviewRow';
import { ReviewSummary } from './ReviewSummary';
import { ReviewTagChip } from './ReviewTagChip';

type ReviewTimelineProps = {
  items: Review[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ReviewTimeline = ({ items, onSelect, loading }: ReviewTimelineProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="review-timeline">
      {items.map(item => (
        <ReviewRow key={item.id} item={item} />
      ))}
      {open && <ReviewImportDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <ReviewSummary key={item.id} item={item} />
      ))}
      <ReviewTagChip label="Review tag chip" />
      <Icon />
      <UserAvatar />
      <ErrorBoundaryFallback title="Error boundary fallback" />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
