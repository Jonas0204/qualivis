import { DateLabel } from '../../../shared/components/DateLabel';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { Card } from '../../../ui/Card/Card';
import { Text } from '../../../ui/Text/Text';
import type { Ticket } from '../types';
import { TicketTagChip } from './TicketTagChip';

type TicketCardProps = {
  item: Ticket;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function TicketCard({ item, onSelect, compact }: TicketCardProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="ticket-card">
      <TicketTagChip label="Ticket tag chip" />
      <Text variant="secondary">Filter</Text>
      <Card size="small" />
      <MoneyAmount title="Money amount" />
      <DateLabel />
    </article>
  );
}
