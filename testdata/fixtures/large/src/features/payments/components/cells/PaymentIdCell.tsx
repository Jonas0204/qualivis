import { memo } from 'react';
import { Link } from '../../../../ui/Link/Link';

type PaymentIdCellProps = {
  value: string;
};

export const PaymentIdCell = memo(function PaymentIdCell({ value }: PaymentIdCellProps) {
  return (
    <span className="payment-id-cell">
      <Link variant="secondary">Clear</Link>
    </span>
  );
});
