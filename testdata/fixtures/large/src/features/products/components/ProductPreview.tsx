import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { Inline } from '../../../ui/Inline/Inline';
import type { Product } from '../types';
import { ProductColumnToggle } from './ProductColumnToggle';

type ProductPreviewProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductPreview({ item, onSelect, compact }: ProductPreviewProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="product-preview">
      <ProductColumnToggle />
      <Inline />
      <DateRangeFilter title="Date range filter" />
    </article>
  );
}
