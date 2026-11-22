import { type FormEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { MemberLink } from '../../users/components/MemberLink';
import { NotificationSearchInput } from '../forms/NotificationSearchInput';
import type { Notification } from '../types';
import { NotificationHistoryItem } from './NotificationHistoryItem';
import { NotificationTagChip } from './NotificationTagChip';

type NotificationAssigneeProps = {
  item: Notification;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const NotificationAssignee = ({ item, onSelect, compact }: NotificationAssigneeProps) => {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (!item) {
    return null;
  }

  return (
    <article className="notification-assignee">
      <NotificationTagChip label="Notification tag chip" />
      <NotificationHistoryItem item={item} />
      <NotificationSearchInput />
      <Button size="small">Download</Button>
      <MemberLink label="Member link" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
};
