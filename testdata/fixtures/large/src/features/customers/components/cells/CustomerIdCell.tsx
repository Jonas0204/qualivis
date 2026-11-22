import { memo, useState } from 'react';
import { Card } from '../../../../ui/Card/Card';
import { CustomerTagChip } from '../CustomerTagChip';

type CustomerIdCellProps = {
  value: string;
};

export const CustomerIdCell = memo(function CustomerIdCell({ value }: CustomerIdCellProps) {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <span className="customer-id-cell">
      <CustomerTagChip label="Customer tag chip" />
      <Card size="small" />
    </span>
  );
});
