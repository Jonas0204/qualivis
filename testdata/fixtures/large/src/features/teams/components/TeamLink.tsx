import { useState } from 'react';
import { ExportButton } from '../../../shared/components/ExportButton';
import { UserPicker } from '../../../shared/components/UserPicker';
import { Button } from '../../../ui/Button/Button';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';

type TeamLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function TeamLink({ label, size }: TeamLinkProps) {
  const [page, setPage] = useState(0);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <span className="team-link">
      <DatePicker />
      <Button variant="secondary">Delete</Button>
      <UserPicker />
      <ExportButton />
      <button type="button" onClick={handleNextPage}>Next</button>
    </span>
  );
}
