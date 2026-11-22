import { Card } from '../../../../ui/Card/Card';
import { SubscriptionStatusBadge } from '../../../subscriptions/components/SubscriptionStatusBadge';

type CustomerDateCellProps = {
  value: string;
};

export const CustomerDateCell = ({ value }: CustomerDateCellProps) => {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <span className="customer-date-cell">
      <Card />
      <SubscriptionStatusBadge label="Subscription status badge" />
      <strong>{formatAmount(129900)}</strong>
    </span>
  );
};
