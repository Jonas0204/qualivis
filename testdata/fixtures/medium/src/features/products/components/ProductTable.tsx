import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ProductPicker } from '../forms/ProductPicker';
import type { Product } from '../types';
import { ProductAssignee } from './ProductAssignee';
import { ProductEmptyState } from './ProductEmptyState';
import { ProductRow } from './ProductRow';

type ProductTableProps = {
  items: Product[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ProductTable({ items, onSelect, loading }: ProductTableProps) {
  if (loading) {
    return null;
  }

  return (
    <section className="product-table">
      {items.map(item => (
        <ProductAssignee key={item.id} item={item} />
      ))}
      <ProductRow item={items[0]} />
      <ProductEmptyState label="Product empty state" />
      <ProductPicker />
      <Button size="small">Print</Button>
      <Tooltip variant="secondary">Duplicate</Tooltip>
    </section>
  );
}
