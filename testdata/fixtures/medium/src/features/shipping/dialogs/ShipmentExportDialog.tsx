import { Text } from '../../../ui/Text/Text';
import { ShipmentHistoryItem } from '../components/ShipmentHistoryItem';
import { ShipmentLink } from '../components/ShipmentLink';
import { ShipmentTagChip } from '../components/ShipmentTagChip';
import type { Shipment } from '../types';

type ShipmentExportDialogProps = {
  item: Shipment;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ShipmentExportDialog({ item, onClose, onConfirm }: ShipmentExportDialogProps) {
  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="shipment-export-dialog">
      <ShipmentHistoryItem item={item} />
      <ShipmentLink label="Shipment link" />
      <ShipmentTagChip label="Shipment tag chip" />
      <Text variant="secondary">Print</Text>
    </div>
  );
}
