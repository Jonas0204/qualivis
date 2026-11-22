import { useState } from 'react';
import { DropdownMenu } from '../../../../ui/DropdownMenu/DropdownMenu';

type PaymentOwnerCellProps = {
  value: string;
};

export function PaymentOwnerCell({ value }: PaymentOwnerCellProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <span className="payment-owner-cell">
      <DropdownMenu variant="ghost" />
    </span>
  );
}
