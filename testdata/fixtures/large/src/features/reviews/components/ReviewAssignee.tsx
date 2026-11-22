import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { ReviewSearchInput } from '../forms/ReviewSearchInput';
import type { Review } from '../types';
import { ReviewLink } from './ReviewLink';
import { ReviewPriorityIcon } from './ReviewPriorityIcon';

type ReviewAssigneeProps = {
  item: Review;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ReviewAssignee = ({ item, onSelect, compact }: ReviewAssigneeProps) => {
  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <article className="review-assignee">
      <ReviewPriorityIcon label="Review priority icon" />
      <ReviewLink label="Review link" />
      <ReviewSearchInput />
      <DropdownMenu size="small" />
      <IconButton size="small" />
      <span className={'dot dot-' + pickColor('open')} />
    </article>
  );
};
