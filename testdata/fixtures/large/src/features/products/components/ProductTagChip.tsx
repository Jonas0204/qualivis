import { useState } from 'react';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { ProductAdvancedFields } from '../forms/ProductAdvancedFields';

type ProductTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ProductTagChip({ label, size }: ProductTagChipProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <span className="product-tag-chip">
      <ProductAdvancedFields />
      <Spinner variant="ghost" />
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
}
