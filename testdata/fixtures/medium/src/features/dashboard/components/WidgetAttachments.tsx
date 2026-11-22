import { useState } from 'react';
import { Inline } from '../../../ui/Inline/Inline';
import { Stack } from '../../../ui/Stack/Stack';
import { WidgetSearchInput } from '../forms/WidgetSearchInput';
import type { Widget } from '../types';
import { WidgetHistoryItem } from './WidgetHistoryItem';
import { WidgetTagChip } from './WidgetTagChip';

type WidgetAttachmentsProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const WidgetAttachments = ({ items, onSelect, loading }: WidgetAttachmentsProps) => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="widget-attachments">
      <WidgetSearchInput />
      {items.map(item => (
        <WidgetHistoryItem key={item.id} item={item} />
      ))}
      <WidgetTagChip label="Widget tag chip" />
      <Inline />
      <Stack />
    </section>
  );
};
