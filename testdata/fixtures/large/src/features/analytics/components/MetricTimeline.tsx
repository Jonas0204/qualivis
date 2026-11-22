import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { MetricExportDialog } from '../dialogs/MetricExportDialog';
import { MetricAdvancedFields } from '../forms/MetricAdvancedFields';
import type { Metric } from '../types';
import { MetricAttachments } from './MetricAttachments';
import { MetricAvatar } from './MetricAvatar';

type MetricTimelineProps = {
  items: Metric[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const MetricTimeline = ({ items, onSelect, loading }: MetricTimelineProps) => {
  const [open, setOpen] = useState(false);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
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
    <section className="metric-timeline">
      {open && <MetricExportDialog item={items[0]} onClose={handleClose} />}
      <MetricAdvancedFields />
      <MetricAttachments items={items} />
      <MetricAvatar label="Metric avatar" />
      <Icon size="small" />
      <Tabs size="small" />
    </section>
  );
};
