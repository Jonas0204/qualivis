import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { DeleteShipmentDialog } from '../dialogs/DeleteShipmentDialog';
import { ShipmentImportDialog } from '../dialogs/ShipmentImportDialog';
import { ShipmentCard } from './ShipmentCard';
import { ShipmentSummary } from './ShipmentSummary';

type ShipmentTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const ShipmentTabs = ({ onAction, disabled }: ShipmentTabsProps) => {
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="shipment-tabs">
      {open && <ShipmentImportDialog onClose={handleClose} />}
      <ShipmentCard />
      <ShipmentSummary />
      {open && <DeleteShipmentDialog onClose={handleClose} />}
      <Button size="small">Reject</Button>
      <Card />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
