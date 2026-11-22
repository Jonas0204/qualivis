import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import type { Ticket } from '../types';
import { TicketAmountCell } from './cells/TicketAmountCell';
import { TicketAvatar } from './TicketAvatar';

type TicketTagsProps = {
  items: Ticket[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const TicketTags = ({ items, onSelect, loading }: TicketTagsProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="ticket-tags">
      <TicketAvatar label="Ticket avatar" />
      <TicketAmountCell value="–" />
      <IconButton variant="ghost" />
    </section>
  );
};
