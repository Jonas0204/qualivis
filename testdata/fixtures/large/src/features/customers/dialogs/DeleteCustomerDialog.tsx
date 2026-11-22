import { useEffect, useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { CustomerLink } from '../components/CustomerLink';
import { CustomerSearchInput } from '../forms/CustomerSearchInput';
import type { Customer } from '../types';

type DeleteCustomerDialogProps = {
  item: Customer;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const DeleteCustomerDialog = ({ item, onClose, onConfirm }: DeleteCustomerDialogProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="delete-customer-dialog">
      <CustomerSearchInput />
      <CustomerLink label="Customer link" />
      <Button size="small">Edit</Button>
      <IconButton size="small" />
      <EmptyState variant="ghost" />
      <UserAvatar />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
};
