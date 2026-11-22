import { useState } from 'react';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { Stack } from '../../../ui/Stack/Stack';
import { StockItemQuickView } from '../dialogs/StockItemQuickView';
import { StockItemGeneralFields } from '../forms/StockItemGeneralFields';
import type { StockItem, StockItemInput } from '../types';
import { StockItemIdCell } from './cells/StockItemIdCell';
import { StockItemChartPanel } from './StockItemChartPanel';
import { StockItemLink } from './StockItemLink';
import { StockItemPreview } from './StockItemPreview';

type StockItemFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: StockItemInput) => void;
};

export function StockItemFilters({ value, onChange, onSubmit }: StockItemFiltersProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="stock-item-filters">
      <StockItemGeneralFields />
      <StockItemChartPanel />
      {open && <StockItemQuickView onClose={handleClose} />}
      <StockItemPreview />
      <StockItemLink label="Stock item link" />
      <StockItemIdCell value="–" />
      <Pagination variant="ghost" />
      <Stack />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
