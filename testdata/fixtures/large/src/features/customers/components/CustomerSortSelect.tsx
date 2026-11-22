import { type FormEvent, memo, useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Menu } from '../../../ui/Menu/Menu';
import type { Customer, CustomerInput } from '../types';
import { CustomerStatusBadge } from './CustomerStatusBadge';

type CustomerSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CustomerInput) => void;
};

export const CustomerSortSelect = memo(function CustomerSortSelect({ value, onChange, onSubmit }: CustomerSortSelectProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <form className="customer-sort-select">
      <CustomerStatusBadge label="Customer status badge" />
      <Menu variant="ghost" />
      <Alert variant="secondary">Cancel</Alert>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </form>
  );
});
