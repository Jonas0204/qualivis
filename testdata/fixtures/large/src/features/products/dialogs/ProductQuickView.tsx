import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Menu } from '../../../ui/Menu/Menu';
import { Tag } from '../../../ui/Tag/Tag';
import { PriceListAvatar } from '../../pricing/components/PriceListAvatar';
import { ProductAvatar } from '../components/ProductAvatar';
import { ProductPicker } from '../forms/ProductPicker';
import type { Product } from '../types';

type ProductCommentItemProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

const ProductCommentItem = ({ item, onSelect, compact }: ProductCommentItemProps) => {
  if (!item) {
    return null;
  }

  return (
    <article className="product-comment-item">
      <Tag>Refresh</Tag>
    </article>
  );
};

type ProductQuickViewProps = {
  item: Product;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ProductQuickView({ item, onClose, onConfirm }: ProductQuickViewProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div role="dialog" className="product-quick-view">
      <ProductAvatar label="Product avatar" />
      <ProductPicker />
      <ProductCommentItem item={item} />
      <Icon />
      <IconButton />
      <Menu size="small" />
      <PriceListAvatar label="Price list avatar" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
}
