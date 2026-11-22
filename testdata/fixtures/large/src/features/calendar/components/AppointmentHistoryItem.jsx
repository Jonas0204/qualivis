import { useState } from 'react';
import { NotesPanel } from '../../../shared/components/NotesPanel';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { AppointmentSkeletonRow } from './AppointmentSkeletonRow';

export const AppointmentHistoryItem = ({ item, onSelect, compact }) => {
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const parseFilters = (search) => {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="appointment-history-item">
      <AppointmentSkeletonRow label="Appointment skeleton row" />
      <DropdownMenu variant="ghost" />
      <NotesPanel />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleNextPage}>Next</button>
    </article>
  );
};
