import { useState } from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Stack } from '../../../ui/Stack/Stack';
import { MetricImportDialog } from '../dialogs/MetricImportDialog';
import type { Metric } from '../types';
import { MetricAssignee } from './MetricAssignee';
import { MetricHistory } from './MetricHistory';
import { MetricHistoryItem } from './MetricHistoryItem';

type MetricStatsProps = {
  item: Metric;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MetricStats({ item, onSelect, compact }: MetricStatsProps) {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="metric-stats">
      {open && <MetricImportDialog item={item} onClose={handleClose} />}
      <MetricAssignee item={item} />
      <MetricHistory items={[item]} />
      <MetricHistoryItem item={item} />
      <DropdownMenu size="small" />
      <Stack variant="ghost" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
