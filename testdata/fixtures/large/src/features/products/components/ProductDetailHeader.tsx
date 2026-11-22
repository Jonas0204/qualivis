import { useState } from 'react';
import { TagList } from '../../../shared/components/TagList';
import { Link } from '../../../ui/Link/Link';
import { Table } from '../../../ui/Table/Table';
import { Text } from '../../../ui/Text/Text';
import { ReviewCard } from '../../reviews/components/ReviewCard';
import type { Product } from '../types';
import { ProductPreview } from './ProductPreview';

type ProductDetailHeaderProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ProductDetailHeader = ({ item, onSelect, compact }: ProductDetailHeaderProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <article className="product-detail-header">
      <ProductPreview item={item} />
      <Link>Delete</Link>
      <Table />
      <Text>Download</Text>
      <TagList items={[item]} />
      <ReviewCard item={item} />
    </article>
  );
};
