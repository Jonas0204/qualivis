import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { ShipmentIdCell } from '../components/cells/ShipmentIdCell';
import { ShipmentComments } from '../components/ShipmentComments';
import { ShipmentNotes } from '../components/ShipmentNotes';
import { ShipmentPreview } from '../components/ShipmentPreview';
import { ShipmentImportDialog } from '../dialogs/ShipmentImportDialog';
import type { Shipment, ShipmentInput } from '../types';
import { ShipmentPicker } from './ShipmentPicker';

type ShipmentFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ShipmentInput) => void;
};

export function ShipmentForm({ value, onChange, onSubmit }: ShipmentFormProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="shipment-form">
      {open && <ShipmentImportDialog onClose={handleClose} />}
      <ShipmentNotes items={[]} />
      <ShipmentPreview />
      <ShipmentComments items={[]} />
      <ShipmentPicker />
      <ShipmentIdCell value="–" />
      <Card variant="ghost" />
      <Button>Clear</Button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
