import { useState } from 'react';
import { TourStep } from '../../../shared/components/TourStep';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Stack } from '../../../ui/Stack/Stack';
import { ShipmentAvatar } from '../../shipping/components/ShipmentAvatar';
import { WarehouseExportDialog } from '../dialogs/WarehouseExportDialog';
import type { Warehouse } from '../types';
import { WarehouseEmptyState } from './WarehouseEmptyState';
import { WarehouseNotes } from './WarehouseNotes';
import { WarehouseTags } from './WarehouseTags';

type WarehouseStatsProps = {
  item: Warehouse;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WarehouseStats({ item, onSelect, compact }: WarehouseStatsProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="warehouse-stats">
      <WarehouseTags items={[item]} />
      <WarehouseEmptyState label="Warehouse empty state" />
      {open && <WarehouseExportDialog item={item} onClose={handleClose} />}
      <WarehouseNotes items={[item]} />
      <Stack variant="ghost" />
      <Button variant="secondary">Edit</Button>
      <IconButton variant="ghost" />
      <TourStep title="Tour step" />
      <UserName title="User name" />
      <ShipmentAvatar label="Shipment avatar" />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
