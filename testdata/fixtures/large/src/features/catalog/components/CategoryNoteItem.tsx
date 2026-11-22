import { TextInput } from '../../../ui/TextInput/TextInput';
import type { Category } from '../types';

type CategoryNoteItemProps = {
  item: Category;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CategoryNoteItem = ({ item, onSelect, compact }: CategoryNoteItemProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <article className="category-note-item">
      <TextInput />
      {renderCount(3)}
    </article>
  );
};
