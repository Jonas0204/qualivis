import { useState } from 'react';
import { FormField } from '../../../ui/FormField/FormField';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { ArchiveMetricDialog } from '../dialogs/ArchiveMetricDialog';
import type { Metric } from '../types';
import { MetricIdCell } from './cells/MetricIdCell';
import { MetricOwnerCell } from './cells/MetricOwnerCell';
import { MetricAttachments } from './MetricAttachments';
import { MetricEmptyState } from './MetricEmptyState';

type MetricActivityPanelProps = {
  items: Metric[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function MetricActivityPanel({ items, onSelect, loading }: MetricActivityPanelProps) {
  const [attempts, setAttempts] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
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
    <section className="metric-activity-panel">
      <MetricEmptyState label="Metric empty state" />
      <MetricAttachments items={items} />
      {open && <ArchiveMetricDialog item={items[0]} onClose={handleClose} />}
      <MetricIdCell value="–" />
      <MetricOwnerCell value="–" />
      <FormField size="small" />
      <Spinner size="small" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Approve 1</dt>
        <dd>cancel</dd>
        <dt>Edit 2</dt>
        <dd>print</dd>
        <dt>Details 3</dt>
        <dd>apply</dd>
        <dt>Share 4</dt>
        <dd>share</dd>
        <dt>Archive 5</dt>
        <dd>approve</dd>
        <dt>Clear 6</dt>
        <dd>archive</dd>
        <dt>Export 7</dt>
        <dd>apply</dd>
      </dl>
    </section>
  );
}
