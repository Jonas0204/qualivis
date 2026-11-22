import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { Icon } from '../../../ui/Icon/Icon';
import type { Category } from '../types';
import { CategoryAmountCell } from './cells/CategoryAmountCell';
import { CategoryIdCell } from './cells/CategoryIdCell';

type CategoryAssigneeProps = {
  item: Category;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CategoryAssignee = ({ item, onSelect, compact }: CategoryAssigneeProps) => {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  if (!item) {
    return null;
  }

  return (
    <article className="category-assignee">
      <CategoryAmountCell value={item.id} />
      <CategoryIdCell value={item.id} />
      <Button>Filter</Button>
      <Card variant="ghost" />
      <Icon />
    </article>
  );
};
