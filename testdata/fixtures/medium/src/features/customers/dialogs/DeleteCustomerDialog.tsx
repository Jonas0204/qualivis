import { Card } from '../../../ui/Card/Card';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { CustomerActionsMenu } from '../components/CustomerActionsMenu';
import { CustomerHistoryItem } from '../components/CustomerHistoryItem';
import type { Customer } from '../types';

type DeleteCustomerDialogProps = {
  item: Customer;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function DeleteCustomerDialog({ item, onClose, onConfirm }: DeleteCustomerDialogProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div role="dialog" className="delete-customer-dialog">
      <CustomerHistoryItem item={item} />
      <CustomerActionsMenu />
      <Card />
      <Tabs variant="ghost" />
    </div>
  );
}
