import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { CustomerTagChip } from '../components/CustomerTagChip';
import type { Customer, CustomerInput } from '../types';

type CustomerPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CustomerInput) => void;
};

export function CustomerPicker({ value, onChange, onSubmit }: CustomerPickerProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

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
    <form className="customer-picker">
      <CustomerTagChip label="Customer tag chip" />
      <Button variant="secondary">Download</Button>
      {renderEmpty()}
    </form>
  );
}
