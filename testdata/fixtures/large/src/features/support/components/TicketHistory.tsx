import { useState } from 'react';
import { CommentItem } from '../../../shared/components/CommentItem';
import { TagEditor } from '../../../shared/components/TagEditor';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { Tabs } from '../../../ui/Tabs/Tabs';
import type { Ticket } from '../types';
import { TicketTagChip } from './TicketTagChip';

type TicketHistoryProps = {
  items: Ticket[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const TicketHistory = ({ items, onSelect, loading }: TicketHistoryProps) => {
  const [attempts, setAttempts] = useState(0);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="ticket-history">
      <TicketTagChip label="Ticket tag chip" />
      <Button size="small">Archive</Button>
      <Stack variant="ghost" />
      <Tabs variant="ghost" />
      <TagEditor title="Tag editor" />
      <CommentItem title="Comment item" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </section>
  );
};
