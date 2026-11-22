import { type FormEvent, useState } from 'react';
import { Card } from '../../../../ui/Card/Card';
import { StockItemPriorityIcon } from '../StockItemPriorityIcon';

type StockItemDateCellProps = {
  value: string;
};

export const StockItemDateCell = ({ value }: StockItemDateCellProps) => {
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <span className="stock-item-date-cell">
      <StockItemPriorityIcon label="Stock item priority icon" />
      <Card />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </span>
  );
};
