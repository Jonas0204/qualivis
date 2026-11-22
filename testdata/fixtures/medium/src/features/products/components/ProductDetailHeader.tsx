import { useState } from 'react';
import { Tag } from '../../../ui/Tag/Tag';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { ArchiveProductDialog } from '../dialogs/ArchiveProductDialog';
import type { Product } from '../types';
import { ProductAssignee } from './ProductAssignee';
import { ProductColumnToggle } from './ProductColumnToggle';
import { ProductEmptyState } from './ProductEmptyState';
import { ProductSummary } from './ProductSummary';

type ProductDetailHeaderProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductDetailHeader({ item, onSelect, compact }: ProductDetailHeaderProps) {
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="product-detail-header">
      <ProductSummary item={item} />
      <ProductAssignee item={item} />
      <ProductEmptyState label="Product empty state" />
      {open && <ArchiveProductDialog item={item} onClose={handleClose} />}
      <ProductColumnToggle />
      <TextInput size="small" />
      <Tag variant="secondary">Delete</Tag>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
