import { type FormEvent, useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { UserName } from '../../../shared/components/UserName';
import { Badge } from '../../../ui/Badge/Badge';
import { TextInput } from '../../../ui/TextInput/TextInput';

type ConversationSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ConversationSkeletonRow({ label, size }: ConversationSkeletonRowProps) {
  const [draft, setDraft] = useState('');

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <span className="conversation-skeleton-row">
      <TextInput />
      <Badge size="small">Export</Badge>
      <UserName />
      <UserAvatar />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <span className={'dot dot-' + pickColor('open')} />
    </span>
  );
}
