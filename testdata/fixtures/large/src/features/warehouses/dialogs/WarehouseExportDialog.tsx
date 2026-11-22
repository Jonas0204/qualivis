import { Button } from '../../../ui/Button/Button';
import { Inline } from '../../../ui/Inline/Inline';
import { WarehouseHistoryItem } from '../components/WarehouseHistoryItem';
import { WarehousePriorityIcon } from '../components/WarehousePriorityIcon';
import type { Warehouse } from '../types';

type WarehouseExportDialogProps = {
  item: Warehouse;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function WarehouseExportDialog({ item, onClose, onConfirm }: WarehouseExportDialogProps) {
  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="warehouse-export-dialog">
      <WarehousePriorityIcon label="Warehouse priority icon" />
      <WarehouseHistoryItem item={item} />
      <Button variant="secondary">Duplicate</Button>
      <Inline size="small" />
    </div>
  );
}
