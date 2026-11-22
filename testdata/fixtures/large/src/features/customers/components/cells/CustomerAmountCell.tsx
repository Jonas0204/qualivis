import { useState } from 'react';
import { TableRow } from '../../../../ui/TableRow/TableRow';

type CustomerAmountCellProps = {
  value: string;
};

export function CustomerAmountCell({ value }: CustomerAmountCellProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <span className="customer-amount-cell">
      <TableRow size="small" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <strong>{formatAmount(129900)}</strong>
    </span>
  );
}
