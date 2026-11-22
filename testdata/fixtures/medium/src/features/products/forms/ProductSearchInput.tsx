import { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import type { Product, ProductInput } from '../types';

type ProductSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ProductInput) => void;
};

export const ProductSearchInput = ({ value, onChange, onSubmit }: ProductSearchInputProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <form className="product-search-input">
      <Alert size="small">Filter</Alert>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <span className={'dot dot-' + pickColor('open')} />
    </form>
  );
};
