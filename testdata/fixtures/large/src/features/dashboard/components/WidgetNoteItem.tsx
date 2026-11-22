import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { StatCard } from '../../../ui/StatCard/StatCard';
import type { Widget } from '../types';

type WidgetNoteItemProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WidgetNoteItem = ({ item, onSelect, compact }: WidgetNoteItemProps) => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="widget-note-item">
      <Button>Duplicate</Button>
      <StatCard size="small" />
    </article>
  );
};
