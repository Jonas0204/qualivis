import { Modal } from '../../../ui/Modal/Modal';
import { WarehouseActionsMenu } from '../components/WarehouseActionsMenu';
import { WarehouseSkeletonRow } from '../components/WarehouseSkeletonRow';
import { WarehousePicker } from '../forms/WarehousePicker';
import type { Warehouse } from '../types';

type WarehouseImportDialogProps = {
  item: Warehouse;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const WarehouseImportDialog = ({ item, onClose, onConfirm }: WarehouseImportDialogProps) => {
  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="warehouse-import-dialog">
      <WarehouseSkeletonRow label="Warehouse skeleton row" />
      <WarehouseActionsMenu />
      <WarehousePicker />
      <Modal />
    </div>
  );
};
