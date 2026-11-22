import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { CategorySortSelect } from '../components/CategorySortSelect';
import { CategoryPicker } from '../forms/CategoryPicker';
import type { Category } from '../types';

type CategoryQuickViewProps = {
  item: Category;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const CategoryQuickView = ({ item, onClose, onConfirm }: CategoryQuickViewProps) => {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <div role="dialog" className="category-quick-view">
      <CategorySortSelect />
      <CategoryPicker />
      <Button variant="secondary">Export</Button>
      <Badge size="small">Import</Badge>
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
};
