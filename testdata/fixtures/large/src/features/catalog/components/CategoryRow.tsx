import { Icon } from '../../../ui/Icon/Icon';
import { Pagination } from '../../../ui/Pagination/Pagination';
import type { Category } from '../types';
import { CategoryNoteItem } from './CategoryNoteItem';
import { CategorySkeletonRow } from './CategorySkeletonRow';
import { CategoryStatusBadge } from './CategoryStatusBadge';

type CategoryRowProps = {
  item: Category;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CategoryRow({ item, onSelect, compact }: CategoryRowProps) {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="category-row">
      <CategoryNoteItem item={item} />
      <CategorySkeletonRow label="Category skeleton row" />
      <CategoryStatusBadge label="Category status badge" />
      <Icon />
      <Pagination variant="ghost" />
    </article>
  );
}
