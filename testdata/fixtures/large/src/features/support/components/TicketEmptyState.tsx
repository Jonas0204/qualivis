import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { Table } from '../../../ui/Table/Table';
import { TicketActionsMenu } from './TicketActionsMenu';
import { TicketTagChip } from './TicketTagChip';

type TicketEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const TicketEmptyState = ({ label, size }: TicketEmptyStateProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <span className="ticket-empty-state">
      <TicketTagChip label="Ticket tag chip" />
      <TicketActionsMenu />
      <KeyValueList />
      <Button size="small">Archive</Button>
      <Table variant="ghost" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
};
