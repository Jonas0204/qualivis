import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { AppointmentImportDialog } from '../dialogs/AppointmentImportDialog';
import { AppointmentAdvancedFields } from '../forms/AppointmentAdvancedFields';
import { AppointmentHistory } from './AppointmentHistory';
import { AppointmentLink } from './AppointmentLink';
import { AppointmentSortSelect } from './AppointmentSortSelect';

export const AppointmentTimeline = ({ items, onSelect, loading }) => {
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="appointment-timeline">
      <AppointmentAdvancedFields />
      {open && <AppointmentImportDialog item={items[0]} onClose={handleClose} />}
      <AppointmentHistory items={items} />
      <AppointmentLink label="Appointment link" />
      <AppointmentSortSelect />
      <IconButton variant="ghost" />
      <UserAvatar />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
