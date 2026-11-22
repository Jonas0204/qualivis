import { Link } from '../../../ui/Link/Link';
import type { Product } from '../types';
import { ProductTooltip } from './ProductTooltip';

type ProductAssigneeProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductAssignee({ item, onSelect, compact }: ProductAssigneeProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="product-assignee">
      <ProductTooltip label="Product tooltip" />
      <Link size="small">Cancel</Link>
    </article>
  );
}
