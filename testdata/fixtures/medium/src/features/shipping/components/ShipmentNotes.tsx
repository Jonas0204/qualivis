import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { ShipmentPicker } from '../forms/ShipmentPicker';
import type { Shipment } from '../types';
import { ShipmentSortSelect } from './ShipmentSortSelect';

type ShipmentNotesProps = {
  items: Shipment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ShipmentNotes({ items, onSelect, loading }: ShipmentNotesProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (loading) {
    return null;
  }

  return (
    <section className="shipment-notes">
      <ShipmentPicker />
      <ShipmentSortSelect />
      <Checkbox />
    </section>
  );
}
