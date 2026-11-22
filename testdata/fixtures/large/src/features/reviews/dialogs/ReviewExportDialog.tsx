import { SelectionCheckbox } from '../../../shared/components/SelectionCheckbox';
import { UserName } from '../../../shared/components/UserName';
import { Icon } from '../../../ui/Icon/Icon';
import { Inline } from '../../../ui/Inline/Inline';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { ReviewHistoryItem } from '../components/ReviewHistoryItem';
import { ReviewPriorityIcon } from '../components/ReviewPriorityIcon';
import { ReviewSkeletonRow } from '../components/ReviewSkeletonRow';
import type { Review } from '../types';

type ReviewExportDialogProps = {
  item: Review;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ReviewExportDialog = ({ item, onClose, onConfirm }: ReviewExportDialogProps) => {
  return (
    <div role="dialog" className="review-export-dialog">
      <ReviewSkeletonRow label="Review skeleton row" />
      <ReviewHistoryItem item={item} />
      <ReviewPriorityIcon label="Review priority icon" />
      <Inline size="small" />
      <Pagination size="small" />
      <Icon variant="ghost" />
      <UserName title="User name" />
      <SelectionCheckbox />
    </div>
  );
};
