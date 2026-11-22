import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Inline } from '../../../ui/Inline/Inline';
import { OrderAdvancedFields } from '../forms/OrderAdvancedFields';
import { OrderSummary } from './OrderSummary';

type OrderToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function OrderToolbar({ onAction, disabled }: OrderToolbarProps) {
  const [attempts, setAttempts] = useState(0);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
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
    <div role="toolbar" className="order-toolbar">
      <OrderSummary />
      <OrderAdvancedFields />
      <Inline size="small" />
      <Icon size="small" />
      {renderEmpty()}
      <span className={'dot dot-' + pickColor('open')} />
    </div>
  );
}
