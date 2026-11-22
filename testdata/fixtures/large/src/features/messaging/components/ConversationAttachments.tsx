import { type FormEvent, useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { ConversationPicker } from '../forms/ConversationPicker';
import type { Conversation } from '../types';
import { ConversationLink } from './ConversationLink';
import { ConversationSkeletonRow } from './ConversationSkeletonRow';

type ConversationAttachmentsProps = {
  items: Conversation[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ConversationAttachments({ items, onSelect, loading }: ConversationAttachmentsProps) {
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="conversation-attachments">
      <ConversationPicker />
      <ConversationLink label="Conversation link" />
      <ConversationSkeletonRow label="Conversation skeleton row" />
      <Avatar variant="ghost" />
      <Pagination variant="ghost" />
      <Button>Duplicate</Button>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </section>
  );
}
