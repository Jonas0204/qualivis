import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { ProductPreview } from '../../products/components/ProductPreview';
import type { Category } from '../types';
import { CategoryCommentItem } from './CategoryCommentItem';
import { CategoryHistoryItem } from './CategoryHistoryItem';
import { CategoryTagChip } from './CategoryTagChip';

type CategoryCardProps = {
  item: Category;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CategoryCard = ({ item, onSelect, compact }: CategoryCardProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <article className="category-card">
      <CategoryHistoryItem item={item} />
      <CategoryTagChip label="Category tag chip" />
      <CategoryCommentItem item={item} />
      <KeyValueList />
      <ProductPreview item={item} />
      {renderCount(3)}
    </article>
  );
};
