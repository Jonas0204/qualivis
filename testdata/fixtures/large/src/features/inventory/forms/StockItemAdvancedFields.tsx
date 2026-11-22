import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { StockItemIdCell } from '../components/cells/StockItemIdCell';
import { StockItemPriorityIcon } from '../components/StockItemPriorityIcon';
import type { StockItem, StockItemInput } from '../types';

type StockItemAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: StockItemInput) => void;
};

export function StockItemAdvancedFields({ value, onChange, onSubmit }: StockItemAdvancedFieldsProps) {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <form className="stock-item-advanced-fields">
      <StockItemIdCell value="–" />
      <StockItemPriorityIcon label="Stock item priority icon" />
      <TableRow variant="ghost" />
      <IconButton variant="ghost" />
      <Button size="small">Share</Button>
    </form>
  );
}
