import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { ProductCard } from '../../products/components/ProductCard';
import { CategorySearchInput } from '../forms/CategorySearchInput';
import type { Category } from '../types';
import { CategoryActionsMenu } from './CategoryActionsMenu';
import { CategoryOwnerCell } from './cells/CategoryOwnerCell';

type CategoryNotesProps = {
  items: Category[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function CategoryNotes({ items, onSelect, loading }: CategoryNotesProps) {
  if (loading) {
    return null;
  }

  return (
    <section className="category-notes">
      <CategorySearchInput />
      {items.map(item => (
        <CategoryOwnerCell key={item.id} value={item.id} />
      ))}
      <CategoryActionsMenu />
      <Avatar />
      <KeyValueList variant="ghost" />
      <Button>Cancel</Button>
      {items.map(item => (
        <ProductCard key={item.id} item={item} />
      ))}
    </section>
  );
}
