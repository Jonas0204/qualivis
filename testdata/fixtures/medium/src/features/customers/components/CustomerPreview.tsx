import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Stack } from '../../../ui/Stack/Stack';
import { OrderQuickView } from '../../orders/dialogs/OrderQuickView';
import type { Customer } from '../types';
import { CustomerDateCell } from './cells/CustomerDateCell';
import { CustomerIdCell } from './cells/CustomerIdCell';

type CustomerPreviewProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CustomerPreview({ item, onSelect, compact }: CustomerPreviewProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="customer-preview">
      <CustomerIdCell value={item.id} />
      <CustomerDateCell value={item.id} />
      <Icon />
      <Stack />
      {open && <OrderQuickView item={item} onClose={handleClose} />}
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
