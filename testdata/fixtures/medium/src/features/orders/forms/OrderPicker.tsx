import { memo, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import type { Order, OrderInput } from '../types';

type OrderPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: OrderInput) => void;
};

export const OrderPicker = memo(function OrderPicker({ value, onChange, onSubmit }: OrderPickerProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <form className="order-picker">
      <Icon variant="ghost" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </form>
  );
});
