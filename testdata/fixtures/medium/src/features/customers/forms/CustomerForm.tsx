import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { CustomerCard } from '../components/CustomerCard';
import { CustomerChartPanel } from '../components/CustomerChartPanel';
import { CustomerHistoryItem } from '../components/CustomerHistoryItem';
import { ArchiveCustomerDialog } from '../dialogs/ArchiveCustomerDialog';
import { CustomerExportDialog } from '../dialogs/CustomerExportDialog';
import type { Customer, CustomerInput } from '../types';

type CustomerFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CustomerInput) => void;
};

export const CustomerForm = ({ value, onChange, onSubmit }: CustomerFormProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const handleSelect = (id: string) => {
    setSelected(id);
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

  return (
    <form className="customer-form">
      <CustomerCard />
      <CustomerChartPanel />
      {open && <ArchiveCustomerDialog onClose={handleClose} />}
      {open && <CustomerExportDialog onClose={handleClose} />}
      <CustomerHistoryItem />
      <Badge size="small">Edit</Badge>
      <Spinner size="small" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
};
