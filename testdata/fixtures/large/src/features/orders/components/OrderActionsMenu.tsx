import { useState } from 'react';
import { Menu } from '../../../ui/Menu/Menu';

type OrderActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const OrderActionsMenu = ({ onAction, disabled }: OrderActionsMenuProps) => {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div role="toolbar" className="order-actions-menu">
      <Menu />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </div>
  );
};
