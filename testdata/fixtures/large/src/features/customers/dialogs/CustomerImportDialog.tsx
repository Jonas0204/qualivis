import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import { CustomerActionsMenu } from '../components/CustomerActionsMenu';
import type { Customer } from '../types';

type CustomerImportDialogProps = {
  item: Customer;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const CustomerImportDialog = ({ item, onClose, onConfirm }: CustomerImportDialogProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div role="dialog" className="customer-import-dialog">
      <CustomerActionsMenu />
      <Button variant="secondary">Filter</Button>
      <Text size="small">Cancel</Text>
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
};
