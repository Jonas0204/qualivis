import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Stack } from '../../../ui/Stack/Stack';
import { ShipmentPreview } from '../../shipping/components/ShipmentPreview';
import { OrderQuickView } from '../dialogs/OrderQuickView';
import { OrderComments } from './OrderComments';

type OrderToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const OrderToolbar = ({ onAction, disabled }: OrderToolbarProps) => {
  const [open, setOpen] = useState(false);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="order-toolbar">
      {open && <OrderQuickView onClose={handleClose} />}
      <OrderComments items={[]} />
      <IconButton variant="ghost" />
      <Stack />
      <ShipmentPreview />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
