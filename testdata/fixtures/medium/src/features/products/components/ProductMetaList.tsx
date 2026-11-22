import { useState } from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import type { Product } from '../types';
import { ProductAvatar } from './ProductAvatar';
import { ProductLink } from './ProductLink';
import { ProductTagChip } from './ProductTagChip';

type ProductMetaListProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ProductMetaList = ({ item, onSelect, compact }: ProductMetaListProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="product-meta-list">
      <ProductTagChip label="Product tag chip" />
      <ProductLink label="Product link" />
      <ProductAvatar label="Product avatar" />
      <DropdownMenu size="small" />
    </article>
  );
};
