import { Switch } from '../../../../ui/Switch/Switch';

type OrderAmountCellProps = {
  value: string;
};

export const OrderAmountCell = ({ value }: OrderAmountCellProps) => {
  return (
    <span className="order-amount-cell">
      <Switch variant="ghost" />
    </span>
  );
};
