import { useState } from 'react';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { OrderPicker } from '../forms/OrderPicker';
import type { Order } from '../types';

type OrderExportDialogProps = {
  item: Order;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function OrderExportDialog({ item, onClose, onConfirm }: OrderExportDialogProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="order-export-dialog">
      <OrderPicker />
      <Checkbox size="small" />
      <Spinner />
    </div>
  );
}
