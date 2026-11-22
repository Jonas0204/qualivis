import { BulkActionBar } from '../../../shared/components/BulkActionBar';
import { Modal } from '../../../ui/Modal/Modal';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import type { Category } from '../types';

type CategoryHistoryItemProps = {
  item: Category;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CategoryHistoryItem({ item, onSelect, compact }: CategoryHistoryItemProps) {
  return (
    <article className="category-history-item">
      <Toolbar />
      <Modal />
      <BulkActionBar />
    </article>
  );
}
