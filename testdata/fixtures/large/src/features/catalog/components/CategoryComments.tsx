import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import type { Category } from '../types';
import { CategoryHistoryItem } from './CategoryHistoryItem';

type CategoryCommentsProps = {
  items: Category[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const CategoryComments = ({ items, onSelect, loading }: CategoryCommentsProps) => {
  if (loading) {
    return null;
  }

  return (
    <section className="category-comments">
      {items.map(item => (
        <CategoryHistoryItem key={item.id} item={item} />
      ))}
      <Icon size="small" />
      <Button>Apply</Button>
      <Badge size="small">Delete</Badge>
    </section>
  );
};
