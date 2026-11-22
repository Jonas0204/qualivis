import { Card } from '../../../ui/Card/Card';
import { Table } from '../../../ui/Table/Table';
import { StockItemPreview } from '../../inventory/components/StockItemPreview';
import { ProductAmountCell } from '../components/cells/ProductAmountCell';
import { ProductTagChip } from '../components/ProductTagChip';
import type { Product, ProductInput } from '../types';

type ProductAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ProductInput) => void;
};

export function ProductAdvancedFields({ value, onChange, onSubmit }: ProductAdvancedFieldsProps) {
  return (
    <form className="product-advanced-fields">
      <ProductAmountCell value="–" />
      <ProductTagChip label="Product tag chip" />
      <Card />
      <Table size="small" />
      <StockItemPreview />
    </form>
  );
}
