import { useState } from 'react';
import { Text } from '../../../ui/Text/Text';
import { PaymentStatusBadge } from '../components/PaymentStatusBadge';
import type { Payment, PaymentInput } from '../types';

type PaymentPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PaymentInput) => void;
};

export const PaymentPicker = ({ value, onChange, onSubmit }: PaymentPickerProps) => {
  const [attempts, setAttempts] = useState(0);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <form className="payment-picker">
      <PaymentStatusBadge label="Payment status badge" />
      <Text>Reject</Text>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </form>
  );
};
