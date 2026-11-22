import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import { ArchiveCategoryDialog } from '../dialogs/ArchiveCategoryDialog';
import { CategoryImportDialog } from '../dialogs/CategoryImportDialog';
import { CategoryAdvancedFields } from '../forms/CategoryAdvancedFields';
import type { Category } from '../types';
import { CategoryCard } from './CategoryCard';
import { CategoryDateCell } from './cells/CategoryDateCell';

type CategoryOverviewProps = {
  item: Category;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CategoryOverview = ({ item, onSelect, compact }: CategoryOverviewProps) => {
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="category-overview">
      <CategoryCard item={item} />
      {open && <ArchiveCategoryDialog item={item} onClose={handleClose} />}
      {open && <CategoryImportDialog item={item} onClose={handleClose} />}
      <CategoryAdvancedFields />
      <CategoryDateCell value={item.id} />
      <Button>Clear</Button>
      <Text variant="secondary">Cancel</Text>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
