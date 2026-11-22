import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { Customer, CustomerInput } from '../types';

type CustomerPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CustomerInput) => void;
};

export function CustomerPicker({ value, onChange, onSubmit }: CustomerPickerProps) {
  const [query, setQuery] = useState('');

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <form className="customer-picker">
      <Button size="small">Details</Button>
    </form>
  );
}
