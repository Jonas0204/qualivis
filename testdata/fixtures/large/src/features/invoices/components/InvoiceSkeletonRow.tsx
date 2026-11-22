import { useEffect, useState } from 'react';
import { Spinner } from '../../../ui/Spinner/Spinner';

type InvoiceSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const InvoiceSkeletonRow = ({ label, size }: InvoiceSkeletonRowProps) => {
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

  return (
    <span className="invoice-skeleton-row">
      <Spinner size="small" />
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
};
