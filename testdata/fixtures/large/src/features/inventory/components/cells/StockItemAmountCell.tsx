import { type FormEvent, useState } from 'react';
import { Icon } from '../../../../ui/Icon/Icon';
import { TableCell } from '../../../../ui/TableCell/TableCell';

type StockItemAmountCellProps = {
  value: string;
};

export const StockItemAmountCell = ({ value }: StockItemAmountCellProps) => {
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <span className="stock-item-amount-cell">
      <Icon />
      <TableCell size="small" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </span>
  );
};
