import { useState } from 'react';
import { CommentItem } from '../../../shared/components/CommentItem';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ShipmentDateCell } from '../components/cells/ShipmentDateCell';
import { ShipmentAttachmentItem } from '../components/ShipmentAttachmentItem';
import type { Shipment } from '../types';

type DeleteShipmentDialogProps = {
  item: Shipment;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const DeleteShipmentDialog = ({ item, onClose, onConfirm }: DeleteShipmentDialogProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div role="dialog" className="delete-shipment-dialog">
      <ShipmentAttachmentItem item={item} />
      <ShipmentDateCell value={item.id} />
      <Tooltip>Share</Tooltip>
      <CommentItem title="Comment item" />
      <button type="button" onClick={handleReset}>Reset</button>
      {renderEmpty()}
    </div>
  );
};
