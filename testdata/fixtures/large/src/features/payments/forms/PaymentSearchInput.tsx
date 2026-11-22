import { useState } from 'react';
import { Tag } from '../../../ui/Tag/Tag';
import type { Payment, PaymentInput } from '../types';

type PaymentSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PaymentInput) => void;
};

export const PaymentSearchInput = ({ value, onChange, onSubmit }: PaymentSearchInputProps) => {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <form className="payment-search-input">
      <Tag size="small">Assign</Tag>
    </form>
  );
};
