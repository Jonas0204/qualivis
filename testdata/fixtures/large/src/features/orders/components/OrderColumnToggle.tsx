import { Card } from '../../../ui/Card/Card';

type OrderColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function OrderColumnToggle({ onAction, disabled }: OrderColumnToggleProps) {
  return (
    <div role="toolbar" className="order-column-toggle">
      <Card size="small" />
    </div>
  );
}
