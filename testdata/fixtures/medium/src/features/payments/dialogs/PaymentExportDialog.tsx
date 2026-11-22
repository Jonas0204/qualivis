import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { PaymentOwnerCell } from '../components/cells/PaymentOwnerCell';
import type { Payment } from '../types';

type PaymentExportDialogProps = {
  item: Payment;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const PaymentExportDialog = ({ item, onClose, onConfirm }: PaymentExportDialogProps) => {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div role="dialog" className="payment-export-dialog">
      <PaymentOwnerCell value={item.id} />
      <Checkbox variant="ghost" />
    </div>
  );
};
