import { useState } from 'react';
import { NotesPanel } from '../../../shared/components/NotesPanel';
import { Icon } from '../../../ui/Icon/Icon';
import { Select } from '../../../ui/Select/Select';
import { NotificationComments } from '../components/NotificationComments';
import { NotificationStatusBadge } from '../components/NotificationStatusBadge';
import { NotificationQuickView } from '../dialogs/NotificationQuickView';
import type { Notification, NotificationInput } from '../types';

type NotificationFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: NotificationInput) => void;
};

export function NotificationForm({ value, onChange, onSubmit }: NotificationFormProps) {
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="notification-form">
      {open && <NotificationQuickView onClose={handleClose} />}
      <NotificationComments items={[]} />
      <NotificationStatusBadge label="Notification status badge" />
      <Icon />
      <Select />
      <NotesPanel title="Notes panel" />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
