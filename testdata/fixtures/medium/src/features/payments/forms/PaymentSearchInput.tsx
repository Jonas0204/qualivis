import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import type { Payment, PaymentInput } from '../types';

type PaymentSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PaymentInput) => void;
};

export function PaymentSearchInput({ value, onChange, onSubmit }: PaymentSearchInputProps) {
  const [expanded, setExpanded] = useState(false);

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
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

  return (
    <form className="payment-search-input">
      <Card variant="ghost" />
      <strong>{formatAmount(129900)}</strong>
      <span className={'dot dot-' + pickColor('open')} />
      <dl className="details">
        <dt>Approve 1</dt>
        <dd>approve</dd>
        <dt>Approve 2</dt>
        <dd>delete</dd>
        <dt>Edit 3</dt>
        <dd>import</dd>
        <dt>Delete 4</dt>
        <dd>approve</dd>
      </dl>
    </form>
  );
}
