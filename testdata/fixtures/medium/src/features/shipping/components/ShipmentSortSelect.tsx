import { useState } from 'react';
import { DateLabel } from '../../../shared/components/DateLabel';
import { Icon } from '../../../ui/Icon/Icon';
import type { Shipment, ShipmentInput } from '../types';
import { ShipmentNoteItem } from './ShipmentNoteItem';

type ShipmentSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ShipmentInput) => void;
};

export function ShipmentSortSelect({ value, onChange, onSubmit }: ShipmentSortSelectProps) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="shipment-sort-select">
      <ShipmentNoteItem />
      <Icon />
      <DateLabel title="Date label" />
    </form>
  );
}
