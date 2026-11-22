import { MapView } from '../../../shared/components/MapView';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Badge } from '../../../ui/Badge/Badge';
import { CustomerDateCell } from '../components/cells/CustomerDateCell';
import { CustomerCommentItem } from '../components/CustomerCommentItem';
import type { Customer } from '../types';

type CustomerExportDialogProps = {
  item: Customer;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const CustomerExportDialog = ({ item, onClose, onConfirm }: CustomerExportDialogProps) => {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="customer-export-dialog">
      <CustomerCommentItem item={item} />
      <CustomerDateCell value={item.id} />
      <Badge size="small">Clear</Badge>
      <MapView />
      <UserAvatar />
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
};
