import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { Product, ProductInput } from '../types';

type ProductPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ProductInput) => void;
};

export const ProductPicker = ({ value, onChange, onSubmit }: ProductPickerProps) => {
  const [attempts, setAttempts] = useState(0);

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <form className="product-picker">
      <Button variant="secondary">Apply</Button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </form>
  );
};
