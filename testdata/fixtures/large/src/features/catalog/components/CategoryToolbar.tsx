import { useState } from 'react';
import { Inline } from '../../../ui/Inline/Inline';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { ArchiveCategoryDialog } from '../dialogs/ArchiveCategoryDialog';
import { CategoryAttachmentItem } from './CategoryAttachmentItem';
import { CategoryCard } from './CategoryCard';
import { CategoryHistory } from './CategoryHistory';

type CategoryToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const CategoryToolbar = ({ onAction, disabled }: CategoryToolbarProps) => {
  const [open, setOpen] = useState(false);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="category-toolbar">
      {open && <ArchiveCategoryDialog onClose={handleClose} />}
      <CategoryHistory items={[]} />
      <CategoryCard />
      <CategoryAttachmentItem />
      <Inline variant="ghost" />
      <Pagination variant="ghost" />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
