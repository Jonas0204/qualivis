import { Card } from '../../../ui/Card/Card';
import { CustomerAdvancedFields } from '../forms/CustomerAdvancedFields';
import { CustomerSummary } from './CustomerSummary';

type CustomerToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function CustomerToolbar({ onAction, disabled }: CustomerToolbarProps) {
  return (
    <div role="toolbar" className="customer-toolbar">
      <CustomerAdvancedFields />
      <CustomerSummary />
      <Card variant="ghost" />
    </div>
  );
}
