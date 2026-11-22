import { useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';

export function AppointmentSortSelect({ value, onChange, onSubmit }) {
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [page, setPage] = useState(0);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <form className="appointment-sort-select">
      <Button variant="secondary">Export</Button>
      <Avatar />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </form>
  );
}
