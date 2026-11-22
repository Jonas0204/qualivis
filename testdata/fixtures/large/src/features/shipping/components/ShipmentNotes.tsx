import { useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { TableCell } from '../../../ui/TableCell/TableCell';
import type { Shipment } from '../types';
import { ShipmentAmountCell } from './cells/ShipmentAmountCell';
import { ShipmentAvatar } from './ShipmentAvatar';

type ShipmentNotesProps = {
  items: Shipment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ShipmentNotes({ items, onSelect, loading }: ShipmentNotesProps) {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="shipment-notes">
      {items.map(item => (
        <ShipmentAmountCell key={item.id} value={item.id} />
      ))}
      <ShipmentAvatar label="Shipment avatar" />
      <Avatar size="small" />
      <TableCell size="small" />
      <Button variant="secondary">Duplicate</Button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </section>
  );
}
