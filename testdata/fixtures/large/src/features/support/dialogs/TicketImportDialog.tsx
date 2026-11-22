import { Icon } from '../../../ui/Icon/Icon';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { TicketActionsMenu } from '../components/TicketActionsMenu';
import { TicketNoteItem } from '../components/TicketNoteItem';
import type { Ticket } from '../types';

type TicketImportDialogProps = {
  item: Ticket;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function TicketImportDialog({ item, onClose, onConfirm }: TicketImportDialogProps) {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="ticket-import-dialog">
      <TicketNoteItem item={item} />
      <TicketActionsMenu />
      <TableRow />
      <Toolbar />
      <Icon />
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
}
