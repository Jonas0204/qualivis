import { Inline } from '../../../ui/Inline/Inline';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import type { Widget } from '../types';
import { WidgetAttachmentItem } from './WidgetAttachmentItem';
import { WidgetNoteItem } from './WidgetNoteItem';
import { WidgetTooltip } from './WidgetTooltip';

type WidgetMetaListProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WidgetMetaList = ({ item, onSelect, compact }: WidgetMetaListProps) => {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="widget-meta-list">
      <WidgetAttachmentItem item={item} />
      <WidgetNoteItem item={item} />
      <WidgetTooltip label="Widget tooltip" />
      <Inline variant="ghost" />
      <Toolbar />
    </article>
  );
};
