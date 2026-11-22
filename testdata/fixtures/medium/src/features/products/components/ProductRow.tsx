import { type FormEvent, useState } from 'react';
import { Table } from '../../../ui/Table/Table';
import type { Product } from '../types';
import { ProductLink } from './ProductLink';
import { ProductSortSelect } from './ProductSortSelect';

type ProductRowProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductRow({ item, onSelect, compact }: ProductRowProps) {
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <article className="product-row">
      <ProductSortSelect />
      <ProductLink label="Product link" />
      <Table variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
}
