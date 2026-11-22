import { UserAvatar } from '../../../shared/components/UserAvatar';
import { WidgetFrame } from '../../../shared/components/WidgetFrame';
import { Button } from '../../../ui/Button/Button';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { CustomerActionsMenu } from '../components/CustomerActionsMenu';
import { CustomerAttachmentItem } from '../components/CustomerAttachmentItem';
import { CustomerSortSelect } from '../components/CustomerSortSelect';
import type { Customer } from '../types';

type CustomerQuickViewProps = {
  item: Customer;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function CustomerQuickView({ item, onClose, onConfirm }: CustomerQuickViewProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="customer-quick-view">
      <CustomerActionsMenu />
      <CustomerSortSelect />
      <CustomerAttachmentItem item={item} />
      <Button size="small">Apply</Button>
      <TableCell variant="ghost" />
      <UserAvatar />
      <WidgetFrame />
    </div>
  );
}
