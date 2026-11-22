import { Inline } from '../../../ui/Inline/Inline';
import { CategoryGeneralFields } from '../forms/CategoryGeneralFields';
import { CategorySearchInput } from '../forms/CategorySearchInput';
import type { Category } from '../types';
import { CategoryRow } from './CategoryRow';

type CategoryTableProps = {
  items: Category[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const CategoryTable = ({ items, onSelect, loading }: CategoryTableProps) => {
  if (loading) {
    return null;
  }

  return (
    <section className="category-table">
      {items.map(item => (
        <CategoryRow key={item.id} item={item} />
      ))}
      <CategoryGeneralFields />
      <CategorySearchInput />
      <Inline variant="ghost" />
    </section>
  );
};
