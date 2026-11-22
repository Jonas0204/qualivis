import { useState } from 'react';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { IntegrationImportDialog } from '../dialogs/IntegrationImportDialog';
import { IntegrationGeneralFields } from '../forms/IntegrationGeneralFields';
import type { Integration } from '../types';
import { IntegrationAssignee } from './IntegrationAssignee';
import { IntegrationChartPanel } from './IntegrationChartPanel';
import { IntegrationPriorityIcon } from './IntegrationPriorityIcon';

type IntegrationTimelineProps = {
  items: Integration[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const IntegrationTimeline = ({ items, onSelect, loading }: IntegrationTimelineProps) => {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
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
    <section className="integration-timeline">
      {open && <IntegrationImportDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <IntegrationChartPanel key={item.id} item={item} />
      ))}
      {items.map(item => (
        <IntegrationAssignee key={item.id} item={item} />
      ))}
      <IntegrationGeneralFields />
      <IntegrationPriorityIcon label="Integration priority icon" />
      <Pagination size="small" />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
