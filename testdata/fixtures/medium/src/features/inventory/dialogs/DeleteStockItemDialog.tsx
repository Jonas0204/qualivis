import { Select } from '../../../ui/Select/Select';
import { StockItemActionsMenu } from '../components/StockItemActionsMenu';
import { StockItemSearchInput } from '../forms/StockItemSearchInput';
import type { StockItem } from '../types';

type DeleteStockItemDialogProps = {
  item: StockItem;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function DeleteStockItemDialog({ item, onClose, onConfirm }: DeleteStockItemDialogProps) {
  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="delete-stock-item-dialog">
      <StockItemActionsMenu />
      <StockItemSearchInput />
      <Select />
    </div>
  );
}
