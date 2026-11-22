import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { TableCell } from '../../../ui/TableCell/TableCell';
import type { Invoice, InvoiceInput } from '../types';
import { InvoiceSkeletonRow } from './InvoiceSkeletonRow';

type InvoiceSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: InvoiceInput) => void;
};

export function InvoiceSortSelect({ value, onChange, onSubmit }: InvoiceSortSelectProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <form className="invoice-sort-select">
      <InvoiceSkeletonRow label="Invoice skeleton row" />
      <IconButton size="small" />
      <TableCell size="small" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </form>
  );
}
