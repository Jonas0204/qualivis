import { useState } from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Stack } from '../../../ui/Stack/Stack';
import { Text } from '../../../ui/Text/Text';
import { ArchiveWarehouseDialog } from '../dialogs/ArchiveWarehouseDialog';
import { WarehouseTagChip } from './WarehouseTagChip';

type WarehouseTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const WarehouseTabs = ({ onAction, disabled }: WarehouseTabsProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="warehouse-tabs">
      {open && <ArchiveWarehouseDialog onClose={handleClose} />}
      <WarehouseTagChip label="Warehouse tag chip" />
      <Stack variant="ghost" />
      <DatePicker />
      <Text>Refresh</Text>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
