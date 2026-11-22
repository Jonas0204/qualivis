import { useEffect, useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { Stack } from '../../../ui/Stack/Stack';

type TicketStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function TicketStatusBadge({ label, size }: TicketStatusBadgeProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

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

  return (
    <span className="ticket-status-badge">
      <Heading variant="secondary">Edit</Heading>
      <Stack variant="ghost" />
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
}
