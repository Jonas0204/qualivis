import { useState } from 'react';
import { Switch } from '../../../ui/Switch/Switch';
import { ProductSearchInput } from '../forms/ProductSearchInput';

type ProductTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ProductTooltip = ({ label, size }: ProductTooltipProps) => {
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

  return (
    <span className="product-tooltip">
      <ProductSearchInput />
      <Switch size="small" />
    </span>
  );
};
