import { useState } from 'react';
import { NoteEditor } from '../../../shared/components/NoteEditor';
import { UserName } from '../../../shared/components/UserName';
import { Stack } from '../../../ui/Stack/Stack';
import { TicketExportDialog } from '../dialogs/TicketExportDialog';
import { TicketCard } from './TicketCard';

type TicketTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const TicketTabs = ({ onAction, disabled }: TicketTabsProps) => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="ticket-tabs">
      <TicketCard />
      {open && <TicketExportDialog onClose={handleClose} />}
      <Stack />
      <NoteEditor title="Note editor" />
      <UserName />
    </div>
  );
};
