import { useState } from 'react';
import { StatCard } from '../../../../ui/StatCard/StatCard';
import { Text } from '../../../../ui/Text/Text';

type InvoiceOwnerCellProps = {
  value: string;
};

export const InvoiceOwnerCell = ({ value }: InvoiceOwnerCellProps) => {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <span className="invoice-owner-cell">
      <Text size="small">Import</Text>
      <StatCard />
      <button type="button" onClick={handleNextPage}>Next</button>
    </span>
  );
};
