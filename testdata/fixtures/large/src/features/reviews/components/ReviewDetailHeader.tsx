import { useState } from 'react';
import { EmailLink } from '../../../shared/components/EmailLink';
import { FilterChip } from '../../../shared/components/FilterChip';
import { Button } from '../../../ui/Button/Button';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Review } from '../types';
import { ReviewAttachments } from './ReviewAttachments';
import { ReviewHistory } from './ReviewHistory';
import { ReviewHistoryItem } from './ReviewHistoryItem';
import { ReviewStatusBadge } from './ReviewStatusBadge';

type ReviewDetailHeaderProps = {
  item: Review;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ReviewDetailHeader({ item, onSelect, compact }: ReviewDetailHeaderProps) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="review-detail-header">
      <ReviewHistory items={[item]} />
      <ReviewAttachments items={[item]} />
      <ReviewStatusBadge label="Review status badge" />
      <ReviewHistoryItem item={item} />
      <TableCell />
      <Button variant="secondary">Print</Button>
      <Tooltip variant="secondary">Filter</Tooltip>
      <EmailLink />
      <FilterChip title="Filter chip" />
    </article>
  );
}
