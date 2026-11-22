import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Switch } from '../../../ui/Switch/Switch';
import { MemberLink } from '../../users/components/MemberLink';
import { AppointmentAvatar } from '../components/AppointmentAvatar';
import { AppointmentHistory } from '../components/AppointmentHistory';
import { AppointmentSummary } from '../components/AppointmentSummary';
import { AppointmentImportDialog } from '../dialogs/AppointmentImportDialog';
import { AppointmentQuickView } from '../dialogs/AppointmentQuickView';

export function AppointmentForm({ value, onChange, onSubmit }) {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="appointment-form">
      {open && <AppointmentImportDialog onClose={handleClose} />}
      <AppointmentHistory items={[]} />
      <AppointmentSummary />
      {open && <AppointmentQuickView onClose={handleClose} />}
      <AppointmentAvatar label="Appointment avatar" />
      <Switch variant="ghost" />
      <UserAvatar title="User avatar" />
      <MemberLink label="Member link" />
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
