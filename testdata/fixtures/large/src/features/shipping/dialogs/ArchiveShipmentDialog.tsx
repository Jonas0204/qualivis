import { useState } from 'react';
import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { Card } from '../../../ui/Card/Card';
import { ShipmentAmountCell } from '../components/cells/ShipmentAmountCell';
import { ShipmentHistoryItem } from '../components/ShipmentHistoryItem';
import type { Shipment } from '../types';

type ArchiveShipmentDialogProps = {
  item: Shipment;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchiveShipmentDialog = ({ item, onClose, onConfirm }: ArchiveShipmentDialogProps) => {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div role="dialog" className="archive-shipment-dialog">
      <ShipmentAmountCell value={item.id} />
      <ShipmentHistoryItem item={item} />
      <Card size="small" />
      <LoadingOverlay />
    </div>
  );
};
