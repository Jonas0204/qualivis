import { useState } from 'react';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Review, ReviewInput } from '../types';

type ReviewSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ReviewInput) => void;
};

export const ReviewSortSelect = ({ value, onChange, onSubmit }: ReviewSortSelectProps) => {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <form className="review-sort-select">
      <Tooltip>Archive</Tooltip>
      <TableCell variant="ghost" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </form>
  );
};
