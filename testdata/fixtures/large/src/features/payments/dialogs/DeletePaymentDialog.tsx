import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import { Select } from '../../../ui/Select/Select';
import { InvoiceStatusBadge } from '../../invoices/components/InvoiceStatusBadge';
import { PaymentSortSelect } from '../components/PaymentSortSelect';
import { PaymentSearchInput } from '../forms/PaymentSearchInput';
import type { Payment } from '../types';

type DeletePaymentDialogProps = {
  item: Payment;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const DeletePaymentDialog = ({ item, onClose, onConfirm }: DeletePaymentDialogProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <div role="dialog" className="delete-payment-dialog">
      <PaymentSearchInput />
      <PaymentSortSelect />
      <Select />
      <Button>Approve</Button>
      <Heading>Filter</Heading>
      <InvoiceStatusBadge label="Invoice status badge" />
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </div>
  );
};
