import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import SupplierQuickView from '../../suppliers/dialogs/SupplierQuickView';
import type { StockItem } from '../types';
import { StockItemAmountCell } from './cells/StockItemAmountCell';
import { StockItemCommentItem } from './StockItemCommentItem';
import { StockItemLink } from './StockItemLink';

type StockItemRowProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const StockItemRow = ({ item, onSelect, compact }: StockItemRowProps) => {
  const [open, setOpen] = useState(false);

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="stock-item-row">
      <StockItemCommentItem item={item} />
      <StockItemLink label="Stock item link" />
      <StockItemAmountCell value={item.id} />
      <Button size="small">Approve</Button>
      <DropdownMenu size="small" />
      {open && <SupplierQuickView item={item} onClose={handleClose} />}
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
