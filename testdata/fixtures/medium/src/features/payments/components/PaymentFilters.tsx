import { useState } from 'react';
import { Barcode } from '../../../shared/components/Barcode';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { Badge } from '../../../ui/Badge/Badge';
import { Text } from '../../../ui/Text/Text';
import { InvoiceQuickView } from '../../invoices/dialogs/InvoiceQuickView';
import { PaymentAdvancedFields } from '../forms/PaymentAdvancedFields';
import type { Payment, PaymentInput } from '../types';
import { PaymentSummary } from './PaymentSummary';

type PaymentFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PaymentInput) => void;
};

export function PaymentFilters({ value, onChange, onSubmit }: PaymentFiltersProps) {
  const [attempts, setAttempts] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="payment-filters">
      <PaymentSummary />
      <PaymentAdvancedFields />
      <Badge size="small">Import</Badge>
      <Text variant="secondary">Duplicate</Text>
      <Barcode />
      <DateRangeFilter />
      {open && <InvoiceQuickView onClose={handleClose} />}
      {renderEmpty()}
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <span className={'dot dot-' + pickColor('open')} />
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>clear</dd>
        <dt>Apply 2</dt>
        <dd>cancel</dd>
        <dt>Reject 3</dt>
        <dd>download</dd>
        <dt>Save 4</dt>
        <dd>details</dd>
        <dt>Edit 5</dt>
        <dd>print</dd>
      </dl>
    </form>
  );
}
