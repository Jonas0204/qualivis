import { Button } from '../../../ui/Button/Button';
import { ProductAvatar } from '../../products/components/ProductAvatar';
import type { Category } from '../types';
import { CategoryStatusBadge } from './CategoryStatusBadge';

type CategoryCommentItemProps = {
  item: Category;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CategoryCommentItem = ({ item, onSelect, compact }: CategoryCommentItemProps) => {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <article className="category-comment-item">
      <CategoryStatusBadge label="Category status badge" />
      <Button size="small">Duplicate</Button>
      <ProductAvatar label="Product avatar" />
      <span className="count">{formatCount(1250)}</span>
    </article>
  );
};
