import { useState } from 'react';
import { Stack } from '../../../../ui/Stack/Stack';

type ProductAmountCellProps = {
  value: string;
};

export const ProductAmountCell = ({ value }: ProductAmountCellProps) => {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <span className="product-amount-cell">
      <Stack variant="ghost" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </span>
  );
};
