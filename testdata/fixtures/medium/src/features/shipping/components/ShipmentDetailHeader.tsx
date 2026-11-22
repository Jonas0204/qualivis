import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { DeleteShipmentDialog } from '../dialogs/DeleteShipmentDialog';
import { ShipmentPicker } from '../forms/ShipmentPicker';
import type { Shipment } from '../types';
import { ShipmentAttachments } from './ShipmentAttachments';

type ShipmentDetailHeaderProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ShipmentDetailHeader({ item, onSelect, compact }: ShipmentDetailHeaderProps) {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="shipment-detail-header">
      {open && <DeleteShipmentDialog item={item} onClose={handleClose} />}
      <ShipmentAttachments items={[item]} />
      <ShipmentPicker />
      <Badge variant="secondary">Refresh</Badge>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
