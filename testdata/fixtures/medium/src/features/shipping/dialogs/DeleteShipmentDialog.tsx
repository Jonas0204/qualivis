import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import { ShipmentSkeletonRow } from '../components/ShipmentSkeletonRow';
import type { Shipment } from '../types';

type DeleteShipmentDialogProps = {
  item: Shipment;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const DeleteShipmentDialog = ({ item, onClose, onConfirm }: DeleteShipmentDialogProps) => {
  return (
    <div role="dialog" className="delete-shipment-dialog">
      <ShipmentSkeletonRow label="Shipment skeleton row" />
      <Button size="small">Archive</Button>
      <Text variant="secondary">Archive</Text>
    </div>
  );
};
