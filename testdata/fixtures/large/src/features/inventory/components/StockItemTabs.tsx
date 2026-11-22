import { useState } from 'react';
import { FilePreview } from '../../../shared/components/FilePreview';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Icon } from '../../../ui/Icon/Icon';
import { TableRow } from '../../../ui/TableRow/TableRow';
import SupplierPreview from '../../suppliers/components/SupplierPreview';
import { StockItemImportDialog } from '../dialogs/StockItemImportDialog';
import { StockItemQuickView } from '../dialogs/StockItemQuickView';
import { StockItemAdvancedFields } from '../forms/StockItemAdvancedFields';
import { StockItemGeneralFields } from '../forms/StockItemGeneralFields';
import { StockItemHistoryItem } from './StockItemHistoryItem';
import { StockItemTooltip } from './StockItemTooltip';

type StockItemTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function StockItemTabs({ onAction, disabled }: StockItemTabsProps) {
  const [open, setOpen] = useState(false);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="stock-item-tabs">
      {open && <StockItemImportDialog onClose={handleClose} />}
      <StockItemGeneralFields />
      {open && <StockItemQuickView onClose={handleClose} />}
      <StockItemAdvancedFields />
      <StockItemTooltip label="Stock item tooltip" />
      <StockItemHistoryItem />
      <Icon />
      <TableRow />
      <FilePreview title="File preview" />
      <UserAvatar />
      <SupplierPreview />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
