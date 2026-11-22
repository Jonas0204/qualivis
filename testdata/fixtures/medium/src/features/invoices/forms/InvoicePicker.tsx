import { Icon } from '../../../ui/Icon/Icon';
import { InvoiceNoteItem } from '../components/InvoiceNoteItem';
import type { Invoice, InvoiceInput } from '../types';

type InvoicePickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: InvoiceInput) => void;
};

export const InvoicePicker = ({ value, onChange, onSubmit }: InvoicePickerProps) => {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <form className="invoice-picker">
      <InvoiceNoteItem />
      <Icon size="small" />
      <strong>{formatAmount(129900)}</strong>
    </form>
  );
};
