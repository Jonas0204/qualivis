import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Switch } from '../../../ui/Switch/Switch';
import type { Warehouse, WarehouseInput } from '../types';

type WarehousePickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WarehouseInput) => void;
};

export function WarehousePicker({ value, onChange, onSubmit }: WarehousePickerProps) {
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleClose = () => {
    setOpen(false);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <form className="warehouse-picker">
      <Button variant="secondary">Delete</Button>
      <Switch />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </form>
  );
}
