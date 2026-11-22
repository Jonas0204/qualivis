import { useEffect, useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Text } from '../../../ui/Text/Text';
import type { Ticket } from '../types';
import { TicketAmountCell } from './cells/TicketAmountCell';

type TicketCommentsProps = {
  items: Ticket[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function TicketComments({ items, onSelect, loading }: TicketCommentsProps) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="ticket-comments">
      {items.map(item => (
        <TicketAmountCell key={item.id} value={item.id} />
      ))}
      <Text variant="secondary">Send</Text>
      <DatePicker />
      <UserAvatar title="User avatar" />
      <time>{formatDate('2024-03-01')}</time>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </section>
  );
}
