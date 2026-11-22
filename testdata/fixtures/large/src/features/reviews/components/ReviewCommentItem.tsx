import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { SelectionCheckbox } from '../../../shared/components/SelectionCheckbox';
import { IconButton } from '../../../ui/IconButton/IconButton';
import type { Review } from '../types';
import { ReviewNoteItem } from './ReviewNoteItem';

type ReviewCommentItemProps = {
  item: Review;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ReviewCommentItem = ({ item, onSelect, compact }: ReviewCommentItemProps) => {
  if (!item) {
    return null;
  }

  return (
    <article className="review-comment-item">
      <ReviewNoteItem item={item} />
      <IconButton variant="ghost" />
      <PriorityBadge title="Priority badge" />
      <SelectionCheckbox title="Selection checkbox" />
    </article>
  );
};
