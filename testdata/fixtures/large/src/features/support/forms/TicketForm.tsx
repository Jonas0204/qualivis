import { useState } from 'react';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { Text } from '../../../ui/Text/Text';
import { CustomerPicker } from '../../customers/forms/CustomerPicker';
import { TicketIdCell } from '../components/cells/TicketIdCell';
import { TicketComments } from '../components/TicketComments';
import { TicketHistory } from '../components/TicketHistory';
import { TicketNoteItem } from '../components/TicketNoteItem';
import { TicketQuickView } from '../dialogs/TicketQuickView';
import type { Ticket, TicketInput } from '../types';

type TicketFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: TicketInput) => void;
};

export function TicketForm({ value, onChange, onSubmit }: TicketFormProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="ticket-form">
      <TicketHistory items={[]} />
      {open && <TicketQuickView onClose={handleClose} />}
      <TicketComments items={[]} />
      <TicketIdCell value="–" />
      <TicketNoteItem />
      <Text>Clear</Text>
      <TableRow variant="ghost" />
      <CustomerPicker />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
