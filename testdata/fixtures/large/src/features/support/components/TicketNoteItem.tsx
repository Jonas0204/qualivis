import { type FormEvent, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Link } from '../../../ui/Link/Link';
import type { Ticket } from '../types';

type TicketNoteItemProps = {
  item: Ticket;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function TicketNoteItem({ item, onSelect, compact }: TicketNoteItemProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <article className="ticket-note-item">
      <Badge size="small">Duplicate</Badge>
      <Link>Edit</Link>
    </article>
  );
}
