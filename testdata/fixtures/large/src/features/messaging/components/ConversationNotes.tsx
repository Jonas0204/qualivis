import { type FormEvent, useState } from 'react';
import { AuditTrail } from '../../../shared/components/AuditTrail';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Table } from '../../../ui/Table/Table';
import type { Conversation } from '../types';
import { ConversationSortSelect } from './ConversationSortSelect';

type ConversationNotesProps = {
  items: Conversation[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ConversationNotes = ({ items, onSelect, loading }: ConversationNotesProps) => {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="conversation-notes">
      <ConversationSortSelect />
      <Table variant="ghost" />
      <UserAvatar />
      <AuditTrail items={items} />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </section>
  );
};
