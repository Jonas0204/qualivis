import { type FormEvent, useState } from 'react';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { ArchiveWidgetDialog } from '../dialogs/ArchiveWidgetDialog';
import type { Widget } from '../types';
import { WidgetChartPanel } from './WidgetChartPanel';

type WidgetTimelineProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function WidgetTimeline({ items, onSelect, loading }: WidgetTimelineProps) {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="widget-timeline">
      {open && <ArchiveWidgetDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <WidgetChartPanel key={item.id} item={item} />
      ))}
      <TableRow size="small" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </section>
  );
}
