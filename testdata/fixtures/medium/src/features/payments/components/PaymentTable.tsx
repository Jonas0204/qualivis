import { useState } from 'react';
import { AddressForm } from '../../../shared/components/AddressForm';
import { ChangeDiff } from '../../../shared/components/ChangeDiff';
import { Button } from '../../../ui/Button/Button';
import { PaymentExportDialog } from '../dialogs/PaymentExportDialog';
import { PaymentAdvancedFields } from '../forms/PaymentAdvancedFields';
import { PaymentSearchInput } from '../forms/PaymentSearchInput';
import type { Payment } from '../types';
import { PaymentRow } from './PaymentRow';
import { PaymentTags } from './PaymentTags';

type PaymentTableProps = {
  items: Payment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const PaymentTable = ({ items, onSelect, loading }: PaymentTableProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="payment-table">
      {items.map(item => (
        <PaymentRow key={item.id} item={item} />
      ))}
      <PaymentAdvancedFields />
      {open && <PaymentExportDialog item={items[0]} onClose={handleClose} />}
      <PaymentTags items={items} />
      <PaymentSearchInput />
      <Button variant="secondary">Clear</Button>
      <AddressForm />
      <ChangeDiff title="Change diff" />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
