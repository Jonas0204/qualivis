import { Text } from '../../../ui/Text/Text';
import { ProductSortSelect } from '../components/ProductSortSelect';
import { ProductStatusBadge } from '../components/ProductStatusBadge';
import type { Product } from '../types';

type ProductImportDialogProps = {
  item: Product;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ProductImportDialog = ({ item, onClose, onConfirm }: ProductImportDialogProps) => {
  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="product-import-dialog">
      <ProductStatusBadge label="Product status badge" />
      <ProductSortSelect />
      <Text>Archive</Text>
    </div>
  );
};
