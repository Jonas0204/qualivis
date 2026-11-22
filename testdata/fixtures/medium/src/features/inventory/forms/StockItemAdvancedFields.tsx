import { useState } from 'react';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { StockItemAmountCell } from '../components/cells/StockItemAmountCell';
import { StockItemColumnToggle } from '../components/StockItemColumnToggle';
import { StockItemSkeletonRow } from '../components/StockItemSkeletonRow';
import type { StockItem, StockItemInput } from '../types';

type StockItemAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: StockItemInput) => void;
};

export function StockItemAdvancedFields({ value, onChange, onSubmit }: StockItemAdvancedFieldsProps) {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <form className="stock-item-advanced-fields">
      <StockItemAmountCell value="–" />
      <StockItemColumnToggle />
      <StockItemSkeletonRow label="Stock item skeleton row" />
      <TableCell size="small" />
      <Toolbar />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </form>
  );
}
