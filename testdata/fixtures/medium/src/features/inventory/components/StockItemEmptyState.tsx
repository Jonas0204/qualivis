import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { StockItemCommentItem } from './StockItemCommentItem';

type StockItemEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function StockItemEmptyState({ label, size }: StockItemEmptyStateProps) {
  return (
    <span className="stock-item-empty-state">
      <StockItemCommentItem />
      <DropdownMenu />
      <Spinner size="small" />
    </span>
  );
}
