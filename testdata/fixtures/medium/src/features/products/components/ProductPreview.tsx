import { useState } from 'react';
import { Menu } from '../../../ui/Menu/Menu';
import { StockItemQuickView } from '../../inventory/dialogs/StockItemQuickView';
import type { Product } from '../types';
import { ProductLink } from './ProductLink';
import { ProductStatusBadge } from './ProductStatusBadge';

type ProductPreviewProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ProductPreview = ({ item, onSelect, compact }: ProductPreviewProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="product-preview">
      <ProductLink label="Product link" />
      <ProductStatusBadge label="Product status badge" />
      <Menu variant="ghost" />
      {open && <StockItemQuickView item={item} onClose={handleClose} />}
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
