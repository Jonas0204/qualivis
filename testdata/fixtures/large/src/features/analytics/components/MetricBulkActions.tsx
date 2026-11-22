import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import { Modal } from '../../../ui/Modal/Modal';
import { MetricExportDialog } from '../dialogs/MetricExportDialog';
import { MetricImportDialog } from '../dialogs/MetricImportDialog';
import { MetricGeneralFields } from '../forms/MetricGeneralFields';
import { MetricChartPanel } from './MetricChartPanel';

type MetricBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const MetricBulkActions = ({ onAction, disabled }: MetricBulkActionsProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="metric-bulk-actions">
      {open && <MetricImportDialog onClose={handleClose} />}
      <MetricChartPanel />
      {open && <MetricExportDialog onClose={handleClose} />}
      <MetricGeneralFields />
      <Button size="small">Assign</Button>
      <Modal size="small" />
      <Divider variant="ghost" />
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
