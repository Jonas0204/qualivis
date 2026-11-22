import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';
import type { Widget } from '../types';
import { WidgetActionsMenu } from './WidgetActionsMenu';
import { WidgetNotes } from './WidgetNotes';

type WidgetTimelineProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function WidgetTimeline({ items, onSelect, loading }: WidgetTimelineProps) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  if (loading) {
    return null;
  }

  return (
    <section className="widget-timeline">
      <WidgetNotes items={items} />
      <WidgetActionsMenu />
      <Button variant="secondary">Archive</Button>
      <Spinner variant="ghost" />
      <time>{formatDate('2024-03-01')}</time>
      <strong>{formatAmount(129900)}</strong>
    </section>
  );
}
