import { memo, useState } from 'react';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import type { Product } from '../types';

type ProductHistoryItemProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ProductHistoryItem = memo(function ProductHistoryItem({ item, onSelect, compact }: ProductHistoryItemProps) {
  const [query, setQuery] = useState('');
  const [attempts, setAttempts] = useState(0);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <article className="product-history-item">
      <Toolbar size="small" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </article>
  );
});
