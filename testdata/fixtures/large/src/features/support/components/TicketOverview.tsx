import { type ChangeEvent, useState } from 'react';
import { Select } from '../../../ui/Select/Select';
import { TicketExportDialog } from '../dialogs/TicketExportDialog';
import { TicketGeneralFields } from '../forms/TicketGeneralFields';
import type { Ticket } from '../types';
import { TicketActionsMenu } from './TicketActionsMenu';
import { TicketColumnToggle } from './TicketColumnToggle';

type TicketOverviewProps = {
  item: Ticket;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const TicketOverview = ({ item, onSelect, compact }: TicketOverviewProps) => {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="ticket-overview">
      <TicketGeneralFields />
      {open && <TicketExportDialog item={item} onClose={handleClose} />}
      <TicketColumnToggle />
      <TicketActionsMenu />
      <Select />
      <input value={draft} onChange={handleDraftChange} />
    </article>
  );
};
