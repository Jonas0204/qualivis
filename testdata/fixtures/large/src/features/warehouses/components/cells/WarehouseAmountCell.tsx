import { Button } from '../../../../ui/Button/Button';
import { Stack } from '../../../../ui/Stack/Stack';

type WarehouseAmountCellProps = {
  value: string;
};

export function WarehouseAmountCell({ value }: WarehouseAmountCellProps) {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <span className="warehouse-amount-cell">
      <Button>Edit</Button>
      <Stack />
      <strong>{formatAmount(129900)}</strong>
    </span>
  );
}
