import { Button } from '../../../ui/Button/Button';
import { ProductFilters } from './ProductFilters';

type ProductTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ProductTooltip({ label, size }: ProductTooltipProps) {
  return (
    <span className="product-tooltip">
      <ProductFilters />
      <Button size="small">Details</Button>
    </span>
  );
}
