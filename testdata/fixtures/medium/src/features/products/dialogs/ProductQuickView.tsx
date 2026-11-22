import { Card } from '../../../ui/Card/Card';
import { ProductOwnerCell } from '../components/cells/ProductOwnerCell';
import { ProductPicker } from '../forms/ProductPicker';
import type { Product } from '../types';

type ProductQuickViewProps = {
  item: Product;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ProductQuickView = ({ item, onClose, onConfirm }: ProductQuickViewProps) => {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="product-quick-view">
      <ProductPicker />
      <ProductOwnerCell value={item.id} />
      <Card variant="ghost" />
    </div>
  );
};
