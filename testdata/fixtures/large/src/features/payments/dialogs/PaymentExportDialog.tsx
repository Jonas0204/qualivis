import { useEffect, useState } from 'react';
import { BulkActionBar } from '../../../shared/components/BulkActionBar';
import { LastUpdated } from '../../../shared/components/LastUpdated';
import { Button } from '../../../ui/Button/Button';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { PaymentIdCell } from '../components/cells/PaymentIdCell';
import { PaymentPicker } from '../forms/PaymentPicker';
import type { Payment } from '../types';

type PaymentExportDialogProps = {
  item: Payment;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const PaymentExportDialog = ({ item, onClose, onConfirm }: PaymentExportDialogProps) => {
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
    <div role="dialog" className="payment-export-dialog">
      <PaymentIdCell value={item.id} />
      <PaymentPicker />
      <Button>Delete</Button>
      <Pagination />
      <BulkActionBar />
      <LastUpdated title="Last updated" />
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
};
