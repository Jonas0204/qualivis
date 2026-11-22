import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { PaymentCommentItem } from '../components/PaymentCommentItem';
import type { Payment, PaymentInput } from '../types';
import { PaymentAdvancedFields } from './PaymentAdvancedFields';

type PaymentFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PaymentInput) => void;
};

export function PaymentForm({ value, onChange, onSubmit }: PaymentFormProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <form className="payment-form">
      <PaymentAdvancedFields />
      <PaymentCommentItem />
      <Card size="small" />
      <Button size="small">Cancel</Button>
    </form>
  );
}
