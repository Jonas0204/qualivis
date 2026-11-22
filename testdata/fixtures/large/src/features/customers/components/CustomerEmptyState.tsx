import { useEffect, useState } from 'react';
import { KpiTile } from '../../../shared/components/KpiTile';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { CustomerIdCell } from './cells/CustomerIdCell';
import { CustomerColumnToggle } from './CustomerColumnToggle';

type CustomerEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const CustomerEmptyState = ({ label, size }: CustomerEmptyStateProps) => {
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
    <span className="customer-empty-state">
      <CustomerIdCell value="–" />
      <CustomerColumnToggle />
      <Avatar />
      <EmptyState size="small" />
      <Button size="small">Download</Button>
      <KpiTile />
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
};
