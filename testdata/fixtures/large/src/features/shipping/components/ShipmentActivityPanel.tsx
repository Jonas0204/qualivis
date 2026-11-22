import { useState } from 'react';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { ArchiveShipmentDialog } from '../dialogs/ArchiveShipmentDialog';
import { DeleteShipmentDialog } from '../dialogs/DeleteShipmentDialog';
import type { Shipment } from '../types';
import { ShipmentAvatar } from './ShipmentAvatar';
import { ShipmentMetaList } from './ShipmentMetaList';
import { ShipmentPreview } from './ShipmentPreview';

type ShipmentActivityPanelProps = {
  items: Shipment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ShipmentActivityPanel = ({ items, onSelect, loading }: ShipmentActivityPanelProps) => {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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
    <section className="shipment-activity-panel">
      {open && <ArchiveShipmentDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <ShipmentMetaList key={item.id} item={item} />
      ))}
      {open && <DeleteShipmentDialog item={items[0]} onClose={handleClose} />}
      <ShipmentPreview item={items[0]} />
      <ShipmentAvatar label="Shipment avatar" />
      <TableRow />
      <Pagination />
      <button type="button" onClick={handleNextPage}>Next</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
