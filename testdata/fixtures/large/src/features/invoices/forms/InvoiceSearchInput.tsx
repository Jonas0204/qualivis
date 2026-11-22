import { useEffect, useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { InvoiceStatusBadge } from '../components/InvoiceStatusBadge';
import type { Invoice, InvoiceInput } from '../types';

type InvoiceSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: InvoiceInput) => void;
};

export function InvoiceSearchInput({ value, onChange, onSubmit }: InvoiceSearchInputProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <form className="invoice-search-input">
      <InvoiceStatusBadge label="Invoice status badge" />
      <Heading variant="secondary">Refresh</Heading>
      <Skeleton size="small" />
      <button type="button" onClick={handleReset}>Reset</button>
      {renderEmpty()}
    </form>
  );
}
