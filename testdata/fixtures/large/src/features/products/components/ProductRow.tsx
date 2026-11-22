import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import type { Product } from '../types';
import { ProductActionsMenu } from './ProductActionsMenu';
import { ProductSortSelect } from './ProductSortSelect';
import { ProductTooltip } from './ProductTooltip';

type ProductRowProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductRow({ item, onSelect, compact }: ProductRowProps) {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <article className="product-row">
      <ProductActionsMenu />
      <ProductTooltip label="Product tooltip" />
      <ProductSortSelect />
      <Divider size="small" />
      <Button variant="secondary">Delete</Button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <span className="count">{formatCount(1250)}</span>
    </article>
  );
}
