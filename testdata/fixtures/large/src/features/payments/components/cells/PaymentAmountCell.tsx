import { memo, useState } from 'react';
import { Icon } from '../../../../ui/Icon/Icon';

type PaymentAmountCellProps = {
  value: string;
};

export const PaymentAmountCell = memo(function PaymentAmountCell({ value }: PaymentAmountCellProps) {
  const [expanded, setExpanded] = useState(false);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <span className="payment-amount-cell">
      <Icon />
    </span>
  );
});
