import { useState } from 'react';
import { NotesPanel } from '../../../shared/components/NotesPanel';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { ArchiveAppointmentDialog } from '../dialogs/ArchiveAppointmentDialog';
import { AppointmentCard } from './AppointmentCard';

export const AppointmentDetailHeader = ({ item, onSelect, compact }) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="appointment-detail-header">
      {open && <ArchiveAppointmentDialog item={item} onClose={handleClose} />}
      <AppointmentCard item={item} />
      <Button size="small">Download</Button>
      <Stack />
      <NotesPanel title="Notes panel" />
      <UserAvatar />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
