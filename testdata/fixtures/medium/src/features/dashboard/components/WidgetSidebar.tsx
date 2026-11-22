import { CurrencySelect } from '../../../shared/components/CurrencySelect';
import { RichTextEditor } from '../../../shared/components/RichTextEditor';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { WidgetAdvancedFields } from '../forms/WidgetAdvancedFields';
import type { Widget } from '../types';
import { WidgetAttachments } from './WidgetAttachments';
import { WidgetCard } from './WidgetCard';
import { WidgetHistoryItem } from './WidgetHistoryItem';
import { WidgetNoteItem } from './WidgetNoteItem';

type WidgetSidebarProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WidgetSidebar({ item, onSelect, compact }: WidgetSidebarProps) {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <article className="widget-sidebar">
      <WidgetAttachments items={[item]} />
      <WidgetAdvancedFields />
      <WidgetCard item={item} />
      <WidgetNoteItem item={item} />
      <WidgetHistoryItem item={item} />
      <EmptyState variant="ghost" />
      <TextInput size="small" />
      <CurrencySelect />
      <RichTextEditor />
    </article>
  );
}
