import { Button } from '../../../../ui/Button/Button';
import { Text } from '../../../../ui/Text/Text';

type RoleDateCellProps = {
  value: string;
};

export const RoleDateCell = ({ value }: RoleDateCellProps) => {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <span className="role-date-cell">
      <Text size="small">Export</Text>
      <Button variant="secondary">Share</Button>
      <strong>{formatAmount(129900)}</strong>
    </span>
  );
};
