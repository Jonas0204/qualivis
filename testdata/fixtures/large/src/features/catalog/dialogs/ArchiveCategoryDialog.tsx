import { Button } from '../../../ui/Button/Button';
import { CategoryAvatar } from '../components/CategoryAvatar';
import { CategoryHistoryItem } from '../components/CategoryHistoryItem';
import { CategoryNoteItem } from '../components/CategoryNoteItem';
import type { Category } from '../types';

type ArchiveCategoryDialogProps = {
  item: Category;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchiveCategoryDialog = ({ item, onClose, onConfirm }: ArchiveCategoryDialogProps) => {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div role="dialog" className="archive-category-dialog">
      <CategoryNoteItem item={item} />
      <CategoryAvatar label="Category avatar" />
      <CategoryHistoryItem item={item} />
      <Button>Details</Button>
    </div>
  );
};
