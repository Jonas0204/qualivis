import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import type { Ticket } from '../types';
import { TicketIdCell } from './cells/TicketIdCell';
import { TicketSortSelect } from './TicketSortSelect';
import { TicketTags } from './TicketTags';

type TicketStatsProps = {
  item: Ticket;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const TicketStats = ({ item, onSelect, compact }: TicketStatsProps) => {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <article className="ticket-stats">
      <TicketTags items={[item]} />
      <TicketSortSelect />
      <TicketIdCell value={item.id} />
      <Button size="small">Refresh</Button>
      <Card size="small" />
    </article>
  );
};
