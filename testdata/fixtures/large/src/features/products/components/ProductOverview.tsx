import { useState } from 'react';
import { EmptySearch } from '../../../shared/components/EmptySearch';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { Select } from '../../../ui/Select/Select';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import type { Product } from '../types';
import { ProductIdCell } from './cells/ProductIdCell';
import { ProductPriorityIcon } from './ProductPriorityIcon';
import { ProductTags } from './ProductTags';

type ProductOverviewProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ProductOverview = ({ item, onSelect, compact }: ProductOverviewProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="product-overview">
      <ProductTags items={[item]} />
      <ProductPriorityIcon label="Product priority icon" />
      <ProductIdCell value={item.id} />
      <Toolbar size="small" />
      <Select size="small" />
      <Spinner variant="ghost" />
      <TrendIndicator title="Trend indicator" />
      <EmptySearch />
    </article>
  );
};
