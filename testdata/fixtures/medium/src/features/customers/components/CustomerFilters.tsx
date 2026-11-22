import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { CustomerQuickView } from '../dialogs/CustomerQuickView';
import { CustomerGeneralFields } from '../forms/CustomerGeneralFields';
import type { Customer, CustomerInput } from '../types';
import { CustomerAttachments } from './CustomerAttachments';
import { CustomerPreview } from './CustomerPreview';

type CustomerFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CustomerInput) => void;
};

export function CustomerFilters({ value, onChange, onSubmit }: CustomerFiltersProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="customer-filters">
      <CustomerAttachments items={[]} />
      <CustomerGeneralFields />
      {open && <CustomerQuickView onClose={handleClose} />}
      <CustomerPreview />
      <Button>Filter</Button>
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
