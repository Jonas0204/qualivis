import { useState } from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { OrderPicker } from '../../orders/forms/OrderPicker';
import { ShipmentExportDialog } from '../dialogs/ShipmentExportDialog';
import type { Shipment } from '../types';
import { ShipmentOwnerCell } from './cells/ShipmentOwnerCell';
import { ShipmentComments } from './ShipmentComments';
import { ShipmentMetaList } from './ShipmentMetaList';
import { ShipmentNoteItem } from './ShipmentNoteItem';
import { ShipmentSummary } from './ShipmentSummary';

type ShipmentTableProps = {
  items: Shipment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ShipmentTable({ items, onSelect, loading }: ShipmentTableProps) {
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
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
    <section className="shipment-table">
      <ShipmentComments items={items} />
      {items.map(item => (
        <ShipmentSummary key={item.id} item={item} />
      ))}
      {open && <ShipmentExportDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <ShipmentMetaList key={item.id} item={item} />
      ))}
      {items.map(item => (
        <ShipmentOwnerCell key={item.id} value={item.id} />
      ))}
      {items.map(item => (
        <ShipmentNoteItem key={item.id} item={item} />
      ))}
      <DatePicker />
      <OrderPicker />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
