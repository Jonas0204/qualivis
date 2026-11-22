import { type FormEvent, useState } from 'react';
import { Table } from '../../../ui/Table/Table';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { PaymentAttachmentItem } from '../components/PaymentAttachmentItem';
import { PaymentTagChip } from '../components/PaymentTagChip';
import type { Payment, PaymentInput } from '../types';

type PaymentAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PaymentInput) => void;
};

export function PaymentAdvancedFields({ value, onChange, onSubmit }: PaymentAdvancedFieldsProps) {
  const [draft, setDraft] = useState('');

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <form className="payment-advanced-fields">
      <PaymentAttachmentItem />
      <PaymentTagChip label="Payment tag chip" />
      <Table />
      <TableCell variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </form>
  );
}
