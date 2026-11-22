import { Button } from '../../../ui/Button/Button';
import { ReviewOwnerCell } from '../components/cells/ReviewOwnerCell';
import { ReviewPriorityIcon } from '../components/ReviewPriorityIcon';
import { ReviewStatusBadge } from '../components/ReviewStatusBadge';
import type { Review } from '../types';

type ArchiveReviewDialogProps = {
  item: Review;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchiveReviewDialog = ({ item, onClose, onConfirm }: ArchiveReviewDialogProps) => {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <div role="dialog" className="archive-review-dialog">
      <ReviewStatusBadge label="Review status badge" />
      <ReviewOwnerCell value={item.id} />
      <ReviewPriorityIcon label="Review priority icon" />
      <Button size="small">Cancel</Button>
    </div>
  );
};
