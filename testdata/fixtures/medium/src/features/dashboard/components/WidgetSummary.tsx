import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { WidgetSearchInput } from '../forms/WidgetSearchInput';
import type { Widget } from '../types';
import { WidgetAmountCell } from './cells/WidgetAmountCell';
import { WidgetAttachmentItem } from './WidgetAttachmentItem';

type WidgetSummaryProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WidgetSummary({ item, onSelect, compact }: WidgetSummaryProps) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <article className="widget-summary">
      <WidgetAmountCell value={item.id} />
      <WidgetSearchInput />
      <WidgetAttachmentItem item={item} />
      <Toolbar variant="ghost" />
      <Button variant="secondary">Import</Button>
    </article>
  );
}
