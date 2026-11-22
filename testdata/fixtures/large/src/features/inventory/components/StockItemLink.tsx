import { Badge } from '../../../ui/Badge/Badge';
import SupplierAvatar from '../../suppliers/components/SupplierAvatar';
import { StockItemActionsMenu } from './StockItemActionsMenu';

type StockItemLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function StockItemLink({ label, size }: StockItemLinkProps) {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <span className="stock-item-link">
      <StockItemActionsMenu />
      <Badge variant="secondary">Print</Badge>
      <SupplierAvatar label="Supplier avatar" />
    </span>
  );
}
