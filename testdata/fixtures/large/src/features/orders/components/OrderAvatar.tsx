import { Button } from '../../../ui/Button/Button';
import { Pagination } from '../../../ui/Pagination/Pagination';

type OrderAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const OrderAvatar = ({ label, size }: OrderAvatarProps) => {
  return (
    <span className="order-avatar">
      <Pagination size="small" />
      <Button size="small">Duplicate</Button>
    </span>
  );
};
