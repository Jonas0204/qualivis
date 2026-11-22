import { Heading } from '../../../../ui/Heading/Heading';
import { Inline } from '../../../../ui/Inline/Inline';

type PaymentOwnerCellProps = {
  value: string;
};

export function PaymentOwnerCell({ value }: PaymentOwnerCellProps) {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <span className="payment-owner-cell">
      <Heading size="small">Delete</Heading>
      <Inline />
    </span>
  );
}
