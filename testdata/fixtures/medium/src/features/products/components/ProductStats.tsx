import { Countdown } from '../../../shared/components/Countdown';
import { UserName } from '../../../shared/components/UserName';
import { Tabs } from '../../../ui/Tabs/Tabs';
import type { Product } from '../types';
import { ProductAmountCell } from './cells/ProductAmountCell';
import { ProductRow } from './ProductRow';

type ProductStatsProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductStats({ item, onSelect, compact }: ProductStatsProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="product-stats">
      <ProductRow item={item} />
      <ProductAmountCell value={item.id} />
      <Tabs size="small" />
      <UserName />
      <Countdown title="Countdown" />
    </article>
  );
}
