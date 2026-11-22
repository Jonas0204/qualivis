import { type FormEvent, useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import type { Member } from '../types';
import { MemberNoteItem } from './MemberNoteItem';

type MemberHistoryItemProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberHistoryItem = ({ item, onSelect, compact }: MemberHistoryItemProps) => {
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
    <article className="member-history-item">
      <MemberNoteItem item={item} />
      <Card variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
};
