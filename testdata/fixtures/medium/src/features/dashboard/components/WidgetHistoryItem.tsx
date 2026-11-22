import { IconButton } from '../../../ui/IconButton/IconButton';
import type { Widget } from '../types';
import { WidgetTagChip } from './WidgetTagChip';

type WidgetHistoryItemProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WidgetHistoryItem = ({ item, onSelect, compact }: WidgetHistoryItemProps) => {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  if (!item) {
    return null;
  }

  return (
    <article className="widget-history-item">
      <WidgetTagChip label="Widget tag chip" />
      <IconButton variant="ghost" />
      <time>{formatDate('2024-03-01')}</time>
    </article>
  );
};
