import { Toolbar } from '../../../ui/Toolbar/Toolbar';

type OrderAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const OrderAvatar = ({ label, size }: OrderAvatarProps) => {
  return (
    <span className="order-avatar">
      <Toolbar />
    </span>
  );
};
