import { useState } from 'react';
import { EmptySearch } from '../../../shared/components/EmptySearch';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { PaymentImportDialog } from '../dialogs/PaymentImportDialog';
import type { Payment } from '../types';
import { PaymentAssignee } from './PaymentAssignee';

type PaymentTableProps = {
  items: Payment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const PaymentTable = ({ items, onSelect, loading }: PaymentTableProps) => {
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="payment-table">
      {open && <PaymentImportDialog item={items[0]} onClose={handleClose} />}
      <PaymentAssignee item={items[0]} />
      <Button variant="secondary">Print</Button>
      <Icon size="small" />
      <UserAvatar />
      <EmptySearch />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
