import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { OrderNoteItem } from '../components/OrderNoteItem';
import { OrderPriorityIcon } from '../components/OrderPriorityIcon';
import type { Order } from '../types';

type DeleteOrderDialogProps = {
  item: Order;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const DeleteOrderDialog = ({ item, onClose, onConfirm }: DeleteOrderDialogProps) => {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div role="dialog" className="delete-order-dialog">
      <OrderNoteItem item={item} />
      <OrderPriorityIcon label="Order priority icon" />
      <Button>Edit</Button>
      <Icon />
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
};
