import { memo } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { WidgetCard } from '../../dashboard/components/WidgetCard';
import type { Metric } from '../types';

type MetricAttachmentItemProps = {
  item: Metric;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MetricAttachmentItem = memo(function MetricAttachmentItem({ item, onSelect, compact }: MetricAttachmentItemProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="metric-attachment-item">
      <IconButton size="small" />
      <WidgetCard item={item} />
    </article>
  );
});
