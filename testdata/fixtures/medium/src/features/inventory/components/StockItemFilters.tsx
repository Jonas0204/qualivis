import { useState } from 'react';
import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { StockItemImportDialog } from '../dialogs/StockItemImportDialog';
import type { StockItem, StockItemInput } from '../types';
import { StockItemAvatar } from './StockItemAvatar';
import { StockItemChartPanel } from './StockItemChartPanel';
import { StockItemEmptyState } from './StockItemEmptyState';
import { StockItemHistory } from './StockItemHistory';

type StockItemFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: StockItemInput) => void;
};

export const StockItemFilters = ({ value, onChange, onSubmit }: StockItemFiltersProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="stock-item-filters">
      <StockItemChartPanel />
      <StockItemHistory items={[]} />
      <StockItemEmptyState label="Stock item empty state" />
      {open && <StockItemImportDialog onClose={handleClose} />}
      <StockItemAvatar label="Stock item avatar" />
      <Tooltip size="small">Download</Tooltip>
      <Button>Edit</Button>
      <LoadingOverlay />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
};
