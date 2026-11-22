import { LastUpdated } from '../../../shared/components/LastUpdated';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { ProductAdvancedFields } from '../forms/ProductAdvancedFields';
import { ProductPreview } from './ProductPreview';
import { ProductSortSelect } from './ProductSortSelect';

type ProductToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function ProductToolbar({ onAction, disabled }: ProductToolbarProps) {
  return (
    <div role="toolbar" className="product-toolbar">
      <ProductPreview />
      <ProductAdvancedFields />
      <ProductSortSelect />
      <Icon variant="ghost" />
      <Button size="small">Edit</Button>
      <LastUpdated />
    </div>
  );
}
