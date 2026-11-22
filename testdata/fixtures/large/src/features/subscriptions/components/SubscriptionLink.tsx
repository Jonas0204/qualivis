import { Spinner } from '../../../ui/Spinner/Spinner';
import { SubscriptionStatusBadge } from './SubscriptionStatusBadge';

type SubscriptionLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const SubscriptionLink = ({ label, size }: SubscriptionLinkProps) => {
  return (
    <span className="subscription-link">
      <SubscriptionStatusBadge label="Subscription status badge" />
      <Spinner variant="ghost" />
    </span>
  );
};
