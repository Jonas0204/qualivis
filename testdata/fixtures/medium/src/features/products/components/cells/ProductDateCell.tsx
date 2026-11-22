import { type FormEvent, useState } from 'react';
import { Badge } from '../../../../ui/Badge/Badge';

type ProductDateCellProps = {
  value: string;
};

export const ProductDateCell = ({ value }: ProductDateCellProps) => {
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <span className="product-date-cell">
      <Badge size="small">Filter</Badge>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
};
