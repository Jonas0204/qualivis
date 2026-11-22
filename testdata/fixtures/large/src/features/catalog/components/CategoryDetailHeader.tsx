import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Select } from '../../../ui/Select/Select';
import { ProductAvatar } from '../../products/components/ProductAvatar';
import { CategoryExportDialog } from '../dialogs/CategoryExportDialog';
import { CategoryGeneralFields } from '../forms/CategoryGeneralFields';
import type { Category } from '../types';
import { CategoryCard } from './CategoryCard';
import { CategoryEmptyState } from './CategoryEmptyState';

type CategoryDetailHeaderProps = {
  item: Category;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CategoryDetailHeader = ({ item, onSelect, compact }: CategoryDetailHeaderProps) => {
  const [open, setOpen] = useState(false);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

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
    <article className="category-detail-header">
      <CategoryCard item={item} />
      <CategoryGeneralFields />
      {open && <CategoryExportDialog item={item} onClose={handleClose} />}
      <CategoryEmptyState label="Category empty state" />
      <Select size="small" />
      <Badge>Apply</Badge>
      <ProductAvatar label="Product avatar" />
      {renderCount(3)}
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
