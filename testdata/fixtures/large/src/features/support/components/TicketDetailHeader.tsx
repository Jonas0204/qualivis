import { Text } from '../../../ui/Text/Text';
import type { Ticket } from '../types';
import { TicketHistory } from './TicketHistory';
import { TicketTags } from './TicketTags';

type TicketDetailHeaderProps = {
  item: Ticket;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const TicketDetailHeader = ({ item, onSelect, compact }: TicketDetailHeaderProps) => {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <article className="ticket-detail-header">
      <TicketHistory items={[item]} />
      <TicketTags items={[item]} />
      <Text>Filter</Text>
      <time>{formatDate('2024-03-01')}</time>
    </article>
  );
};
