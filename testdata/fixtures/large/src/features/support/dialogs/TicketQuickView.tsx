import { Button } from '../../../ui/Button/Button';
import { Menu } from '../../../ui/Menu/Menu';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { TicketAmountCell } from '../components/cells/TicketAmountCell';
import { TicketAvatar } from '../components/TicketAvatar';
import type { Ticket } from '../types';

type TicketQuickViewProps = {
  item: Ticket;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function TicketQuickView({ item, onClose, onConfirm }: TicketQuickViewProps) {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <div role="dialog" className="ticket-quick-view">
      <TicketAvatar label="Ticket avatar" />
      <TicketAmountCell value={item.id} />
      <Button variant="secondary">Approve</Button>
      <Menu variant="ghost" />
      <Toolbar />
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
}
