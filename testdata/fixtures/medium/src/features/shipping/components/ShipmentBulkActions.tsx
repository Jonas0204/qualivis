import { useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { ArchiveShipmentDialog } from '../dialogs/ArchiveShipmentDialog';
import { ShipmentExportDialog } from '../dialogs/ShipmentExportDialog';
import { ShipmentImportDialog } from '../dialogs/ShipmentImportDialog';
import { ShipmentCard } from './ShipmentCard';
import { ShipmentColumnToggle } from './ShipmentColumnToggle';

type ShipmentBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const ShipmentBulkActions = ({ onAction, disabled }: ShipmentBulkActionsProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="shipment-bulk-actions">
      {open && <ShipmentImportDialog onClose={handleClose} />}
      {open && <ShipmentExportDialog onClose={handleClose} />}
      <ShipmentCard />
      {open && <ArchiveShipmentDialog onClose={handleClose} />}
      <ShipmentColumnToggle />
      <Skeleton size="small" />
      <Avatar variant="ghost" />
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
