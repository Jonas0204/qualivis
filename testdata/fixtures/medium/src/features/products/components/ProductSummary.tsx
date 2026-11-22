import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import type { Product } from '../types';
import { ProductTagChip } from './ProductTagChip';

type ProductSummaryProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductSummary({ item, onSelect, compact }: ProductSummaryProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const handleClose = () => {
    setOpen(false);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (!item) {
    return null;
  }

  return (
    <article className="product-summary">
      <ProductTagChip label="Product tag chip" />
      <Button>Import</Button>
      <Stack />
    </article>
  );
}
