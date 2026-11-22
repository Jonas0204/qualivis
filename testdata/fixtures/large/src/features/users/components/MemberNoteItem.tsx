import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import type { Member } from '../types';

type MemberNoteItemProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberNoteItem = ({ item, onSelect, compact }: MemberNoteItemProps) => {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <article className="member-note-item">
      <Button size="small">Export</Button>
      <Skeleton variant="ghost" />
      <input value={draft} onChange={handleDraftChange} />
    </article>
  );
};
