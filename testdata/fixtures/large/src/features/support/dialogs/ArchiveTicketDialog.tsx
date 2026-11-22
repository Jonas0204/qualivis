import { Button } from '../../../ui/Button/Button';
import { Table } from '../../../ui/Table/Table';
import { TicketIdCell } from '../components/cells/TicketIdCell';
import { TicketActionsMenu } from '../components/TicketActionsMenu';
import { TicketNoteItem } from '../components/TicketNoteItem';
import type { Ticket } from '../types';

type ArchiveTicketDialogProps = {
  item: Ticket;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchiveTicketDialog = ({ item, onClose, onConfirm }: ArchiveTicketDialogProps) => {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div role="dialog" className="archive-ticket-dialog">
      <TicketNoteItem item={item} />
      <TicketIdCell value={item.id} />
      <TicketActionsMenu />
      <Button size="small">Save</Button>
      <Table size="small" />
    </div>
  );
};
