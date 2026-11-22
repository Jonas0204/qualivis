import { useState } from 'react';
import { Switch } from '../../../ui/Switch/Switch';
import { WidgetImportDialog } from '../dialogs/WidgetImportDialog';
import type { Widget } from '../types';
import { WidgetChartPanel } from './WidgetChartPanel';
import { WidgetNotes } from './WidgetNotes';

type WidgetStatsProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WidgetStats = ({ item, onSelect, compact }: WidgetStatsProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <article className="widget-stats">
      {open && <WidgetImportDialog item={item} onClose={handleClose} />}
      <WidgetNotes items={[item]} />
      <WidgetChartPanel item={item} />
      <Switch variant="ghost" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
