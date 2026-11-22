import { useState } from 'react';
import { FilterBar } from '../../../shared/components/FilterBar';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { ProductQuickView } from '../../products/dialogs/ProductQuickView';
import { StockItemGeneralFields } from '../forms/StockItemGeneralFields';
import { StockItemAmountCell } from './cells/StockItemAmountCell';
import { StockItemAttachments } from './StockItemAttachments';
import { StockItemEmptyState } from './StockItemEmptyState';

type StockItemTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function StockItemTabs({ onAction, disabled }: StockItemTabsProps) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="stock-item-tabs">
      <StockItemGeneralFields />
      <StockItemAttachments items={[]} />
      <StockItemEmptyState label="Stock item empty state" />
      <StockItemAmountCell value="–" />
      <Checkbox size="small" />
      <FilterBar />
      {open && <ProductQuickView onClose={handleClose} />}
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
