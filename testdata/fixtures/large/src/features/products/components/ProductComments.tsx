import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import { Tabs } from '../../../ui/Tabs/Tabs';
import type { Product } from '../types';
import { ProductDateCell } from './cells/ProductDateCell';
import { ProductStatusBadge } from './ProductStatusBadge';

type ProductCommentsProps = {
  items: Product[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ProductComments({ items, onSelect, loading }: ProductCommentsProps) {
  if (loading) {
    return null;
  }

  return (
    <section className="product-comments">
      <ProductStatusBadge label="Product status badge" />
      {items.map(item => (
        <ProductDateCell key={item.id} value={item.id} />
      ))}
      <Button size="small">Filter</Button>
      <Tabs size="small" />
      <Heading size="small">Duplicate</Heading>
    </section>
  );
}
