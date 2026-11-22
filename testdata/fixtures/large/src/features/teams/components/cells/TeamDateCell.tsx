import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../../ui/Button/Button';

type TeamDateCellProps = {
  value: string;
};

export const TeamDateCell = ({ value }: TeamDateCellProps) => {
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <span className="team-date-cell">
      <Button>Refresh</Button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleNextPage}>Next</button>
    </span>
  );
};
