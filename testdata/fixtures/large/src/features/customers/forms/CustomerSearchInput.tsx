import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { CustomerTooltip } from '../components/CustomerTooltip';
import type { Customer, CustomerInput } from '../types';

type CustomerSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CustomerInput) => void;
};

export const CustomerSearchInput = ({ value, onChange, onSubmit }: CustomerSearchInputProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <form className="customer-search-input">
      <CustomerTooltip label="Customer tooltip" />
      <Button size="small">Delete</Button>
    </form>
  );
};
