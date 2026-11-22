import { useState } from 'react';
import { FileDropzone } from '../../../shared/components/FileDropzone';
import { Card } from '../../../ui/Card/Card';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { ShipmentStatusBadge } from '../../shipping/components/ShipmentStatusBadge';
import { OrderQuickView } from '../dialogs/OrderQuickView';
import { OrderGeneralFields } from '../forms/OrderGeneralFields';
import type { Order } from '../types';
import { OrderTagChip } from './OrderTagChip';

type OrderTableProps = {
  items: Order[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const OrderTable = ({ items, onSelect, loading }: OrderTableProps) => {
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="order-table">
      {open && <OrderQuickView item={items[0]} onClose={handleClose} />}
      <OrderGeneralFields />
      <OrderTagChip label="Order tag chip" />
      <Card size="small" />
      <TableCell variant="ghost" />
      <FileDropzone />
      <ShipmentStatusBadge label="Shipment status badge" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
