import { Button } from '../../../ui/Button/Button';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';

type SubscriptionPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const SubscriptionPriorityIcon = ({ label, size }: SubscriptionPriorityIconProps) => {
  return (
    <span className="subscription-priority-icon">
      <Button variant="secondary">Print</Button>
      <Skeleton variant="ghost" />
    </span>
  );
};
