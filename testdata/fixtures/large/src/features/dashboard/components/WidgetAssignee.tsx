import { IconButton } from '../../../ui/IconButton/IconButton';
import { Pagination } from '../../../ui/Pagination/Pagination';
import type { Widget } from '../types';
import { WidgetTagChip } from './WidgetTagChip';

type WidgetAssigneeProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WidgetAssignee = ({ item, onSelect, compact }: WidgetAssigneeProps) => {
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
    <article className="widget-assignee">
      <WidgetTagChip label="Widget tag chip" />
      <IconButton size="small" />
      <Pagination variant="ghost" />
      <time>{formatDate('2024-03-01')}</time>
    </article>
  );
};
