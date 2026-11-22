import { type ChangeEvent, useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { Icon } from '../../../ui/Icon/Icon';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { TicketAvatar } from '../components/TicketAvatar';
import { TicketNoteItem } from '../components/TicketNoteItem';
import type { Ticket } from '../types';

type TicketExportDialogProps = {
  item: Ticket;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function TicketExportDialog({ item, onClose, onConfirm }: TicketExportDialogProps) {
  const [draft, setDraft] = useState('');

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="ticket-export-dialog">
      <TicketNoteItem item={item} />
      <TicketAvatar label="Ticket avatar" />
      <StatCard />
      <Card size="small" />
      <Icon size="small" />
      <input value={draft} onChange={handleDraftChange} />
    </div>
  );
}
