import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { ShipmentAmountCell } from '../components/cells/ShipmentAmountCell';
import { ShipmentCommentItem } from '../components/ShipmentCommentItem';
import { ShipmentStatusBadge } from '../components/ShipmentStatusBadge';
import type { Shipment } from '../types';

type ArchiveShipmentDialogProps = {
  item: Shipment;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ArchiveShipmentDialog({ item, onClose, onConfirm }: ArchiveShipmentDialogProps) {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div role="dialog" className="archive-shipment-dialog">
      <ShipmentStatusBadge label="Shipment status badge" />
      <ShipmentAmountCell value={item.id} />
      <ShipmentCommentItem item={item} />
      <DatePicker size="small" />
    </div>
  );
}
