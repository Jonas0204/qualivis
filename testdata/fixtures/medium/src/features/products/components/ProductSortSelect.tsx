import { type FormEvent, memo, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import type { Product, ProductInput } from '../types';

type ProductSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ProductInput) => void;
};

export const ProductSortSelect = memo(function ProductSortSelect({ value, onChange, onSubmit }: ProductSortSelectProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState('name');
  const [attempts, setAttempts] = useState(0);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <form className="product-sort-select">
      <Icon variant="ghost" />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </form>
  );
});
