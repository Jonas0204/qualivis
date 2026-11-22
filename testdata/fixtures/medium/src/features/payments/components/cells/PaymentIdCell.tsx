import { memo } from 'react';
import { KeyValueList } from '../../../../ui/KeyValueList/KeyValueList';
import { PaymentAttachmentItem } from '../PaymentAttachmentItem';

type PaymentIdCellProps = {
  value: string;
};

export const PaymentIdCell = memo(function PaymentIdCell({ value }: PaymentIdCellProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <span className="payment-id-cell">
      <PaymentAttachmentItem />
      <KeyValueList size="small" />
    </span>
  );
});
