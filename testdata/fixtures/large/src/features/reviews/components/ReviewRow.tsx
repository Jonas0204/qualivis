import { useState } from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { ProductPreview } from '../../products/components/ProductPreview';
import type { Review } from '../types';
import { ReviewAttachmentItem } from './ReviewAttachmentItem';

type ReviewRowProps = {
  item: Review;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ReviewRow({ item, onSelect, compact }: ReviewRowProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="review-row">
      <ReviewAttachmentItem item={item} />
      <DatePicker size="small" />
      <ProductPreview item={item} />
    </article>
  );
}
