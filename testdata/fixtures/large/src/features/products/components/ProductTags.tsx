import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { PriceListCard } from '../../pricing/components/PriceListCard';
import type { Product } from '../types';
import { ProductDateCell } from './cells/ProductDateCell';
import { ProductPriorityIcon } from './ProductPriorityIcon';

type ProductTagsProps = {
  items: Product[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ProductTags = ({ items, onSelect, loading }: ProductTagsProps) => {
  if (loading) {
    return null;
  }

  return (
    <section className="product-tags">
      {items.map(item => (
        <ProductDateCell key={item.id} value={item.id} />
      ))}
      <ProductPriorityIcon label="Product priority icon" />
      <Checkbox variant="ghost" />
      {items.map(item => (
        <PriceListCard key={item.id} item={item} />
      ))}
    </section>
  );
};
