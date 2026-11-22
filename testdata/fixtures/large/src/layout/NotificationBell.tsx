import { type FormEvent, useState } from 'react';
import { Badge } from '../ui/Badge/Badge';
import { Button } from '../ui/Button/Button';
import { Icon } from '../ui/Icon/Icon';
import { Tabs } from '../ui/Tabs/Tabs';

type NotificationBellProps = {
  title?: string;
  compact?: boolean;
};

export const NotificationBell = ({ title, compact }: NotificationBellProps) => {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <div className="notification-bell">
      <Icon />
      <Tabs size="small" />
      <Badge size="small">Assign</Badge>
      <Button size="small">Clear</Button>
    </div>
  );
};
