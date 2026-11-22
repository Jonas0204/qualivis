import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Text } from '../../../ui/Text/Text';
import { PaymentSortSelect } from '../components/PaymentSortSelect';
import type { Payment } from '../types';

type PaymentImportDialogProps = {
  item: Payment;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function PaymentImportDialog({ item, onClose, onConfirm }: PaymentImportDialogProps) {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="payment-import-dialog">
      <PaymentSortSelect />
      <Text variant="secondary">Details</Text>
      <Checkbox variant="ghost" />
      <Button size="small">Edit</Button>
      {renderEmpty()}
    </div>
  );
}
