import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import type { Product } from '../types';
import { ProductActionsMenu } from './ProductActionsMenu';
import { ProductLink } from './ProductLink';
import { ProductNoteItem } from './ProductNoteItem';

type ProductMetaListProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductMetaList({ item, onSelect, compact }: ProductMetaListProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <article className="product-meta-list">
      <ProductActionsMenu />
      <ProductLink label="Product link" />
      <ProductNoteItem item={item} />
      <Divider size="small" />
      <Button>Approve</Button>
      <Skeleton />
    </article>
  );
}
