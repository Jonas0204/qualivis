import { type FormEvent, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { ShipmentAttachmentItem } from '../components/ShipmentAttachmentItem';
import type { Shipment } from '../types';

type ShipmentImportDialogProps = {
  item: Shipment;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ShipmentImportDialog({ item, onClose, onConfirm }: ShipmentImportDialogProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <div role="dialog" className="shipment-import-dialog">
      <ShipmentAttachmentItem item={item} />
      <Icon size="small" />
      <Pagination />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </div>
  );
}
