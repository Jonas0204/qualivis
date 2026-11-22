import { TeamPicker } from '../../../shared/components/TeamPicker';
import { Button } from '../../../ui/Button/Button';
import { Modal } from '../../../ui/Modal/Modal';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { ProductSortSelect } from './ProductSortSelect';

type ProductEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ProductEmptyState({ label, size }: ProductEmptyStateProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <span className="product-empty-state">
      <ProductSortSelect />
      <Spinner size="small" />
      <Button variant="secondary">Refresh</Button>
      <Modal variant="ghost" />
      <TeamPicker title="Team picker" />
    </span>
  );
}
