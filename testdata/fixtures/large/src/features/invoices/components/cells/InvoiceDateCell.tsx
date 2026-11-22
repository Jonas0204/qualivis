import { useState } from 'react';
import { Button } from '../../../../ui/Button/Button';
import { InvoiceSkeletonRow } from '../InvoiceSkeletonRow';

type InvoiceDateCellProps = {
  value: string;
};

export const InvoiceDateCell = ({ value }: InvoiceDateCellProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <span className="invoice-date-cell">
      <InvoiceSkeletonRow label="Invoice skeleton row" />
      <Button>Details</Button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
};
