import { useState } from 'react';
import { Link } from '../../../../ui/Link/Link';

type SubscriptionIdCellProps = {
  value: string;
};

export function SubscriptionIdCell({ value }: SubscriptionIdCellProps) {
  const [attempts, setAttempts] = useState(0);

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

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <span className="subscription-id-cell">
      <Link variant="secondary">Approve</Link>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </span>
  );
}
