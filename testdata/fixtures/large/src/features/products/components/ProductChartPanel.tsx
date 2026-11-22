import { type FormEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Tag } from '../../../ui/Tag/Tag';
import type { Product } from '../types';
import { ProductIdCell } from './cells/ProductIdCell';
import { ProductTooltip } from './ProductTooltip';

type ProductChartPanelProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductChartPanel({ item, onSelect, compact }: ProductChartPanelProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <article className="product-chart-panel">
      <ProductTooltip label="Product tooltip" />
      <ProductIdCell value={item.id} />
      <Tag variant="secondary">Details</Tag>
      <Button variant="secondary">Duplicate</Button>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
}
