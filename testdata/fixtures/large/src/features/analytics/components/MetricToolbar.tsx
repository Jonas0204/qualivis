import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { ArchiveMetricDialog } from '../dialogs/ArchiveMetricDialog';
import { MetricGeneralFields } from '../forms/MetricGeneralFields';
import { MetricAssignee } from './MetricAssignee';
import { MetricCard } from './MetricCard';
import { MetricLink } from './MetricLink';
import { MetricTooltip } from './MetricTooltip';

type MetricToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const MetricToolbar = ({ onAction, disabled }: MetricToolbarProps) => {
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="metric-toolbar">
      <MetricAssignee />
      {open && <ArchiveMetricDialog onClose={handleClose} />}
      <MetricCard />
      <MetricGeneralFields />
      <MetricTooltip label="Metric tooltip" />
      <MetricLink label="Metric link" />
      <Button variant="secondary">Reject</Button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
};
