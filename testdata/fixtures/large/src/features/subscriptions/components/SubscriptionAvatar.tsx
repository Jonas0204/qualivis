import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';

type SubscriptionAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const SubscriptionAvatar = ({ label, size }: SubscriptionAvatarProps) => {
  return (
    <span className="subscription-avatar">
      <Button size="small">Approve</Button>
      <DropdownMenu />
    </span>
  );
};
