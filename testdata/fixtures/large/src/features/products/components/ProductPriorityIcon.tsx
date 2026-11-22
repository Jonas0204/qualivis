import { memo } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { ProductTooltip } from './ProductTooltip';

type ProductPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ProductPriorityIcon = memo(function ProductPriorityIcon({ label, size }: ProductPriorityIconProps) {
  return (
    <span className="product-priority-icon">
      <ProductTooltip label="Product tooltip" />
      <Skeleton />
      <IconButton />
    </span>
  );
});
