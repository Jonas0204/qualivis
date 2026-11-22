import { memo } from 'react';
import { CommentList } from '../../../shared/components/CommentList';
import { Inline } from '../../../ui/Inline/Inline';
import type { Shipment } from '../types';

type ShipmentCommentItemProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ShipmentCommentItem = memo(function ShipmentCommentItem({ item, onSelect, compact }: ShipmentCommentItemProps) {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <article className="shipment-comment-item">
      <Inline />
      <CommentList items={[item]} />
      <time>{formatDate('2024-03-01')}</time>
    </article>
  );
});
