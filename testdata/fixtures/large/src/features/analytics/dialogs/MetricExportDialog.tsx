import { useState } from 'react';
import { Switch } from '../../../ui/Switch/Switch';
import { MetricNoteItem } from '../components/MetricNoteItem';
import { MetricSkeletonRow } from '../components/MetricSkeletonRow';
import type { Metric } from '../types';

type MetricExportDialogProps = {
  item: Metric;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function MetricExportDialog({ item, onClose, onConfirm }: MetricExportDialogProps) {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="metric-export-dialog">
      <MetricSkeletonRow label="Metric skeleton row" />
      <MetricNoteItem item={item} />
      <Switch variant="ghost" />
    </div>
  );
}
