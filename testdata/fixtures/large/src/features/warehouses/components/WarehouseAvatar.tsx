import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';

type WarehouseAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WarehouseAvatar = ({ label, size }: WarehouseAvatarProps) => {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <span className="warehouse-avatar">
      <Card />
      <Button variant="secondary">Print</Button>
      <strong>{formatAmount(129900)}</strong>
    </span>
  );
};
