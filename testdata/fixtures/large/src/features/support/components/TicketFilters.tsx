import { useState } from 'react';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import { ArchiveTicketDialog } from '../dialogs/ArchiveTicketDialog';
import { TicketExportDialog } from '../dialogs/TicketExportDialog';
import { TicketQuickView } from '../dialogs/TicketQuickView';
import type { Ticket, TicketInput } from '../types';
import { TicketStatusBadge } from './TicketStatusBadge';

type TicketFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: TicketInput) => void;
};

export function TicketFilters({ value, onChange, onSubmit }: TicketFiltersProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleClose = () => {
    setOpen(false);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <form className="ticket-filters">
      {open && <ArchiveTicketDialog onClose={handleClose} />}
      {open && <TicketExportDialog onClose={handleClose} />}
      {open && <TicketQuickView onClose={handleClose} />}
      <TicketStatusBadge label="Ticket status badge" />
      <Badge variant="secondary">Export</Badge>
      <Button size="small">Approve</Button>
      <Text variant="secondary">Archive</Text>
      <StatusBadge />
      <UserAvatar title="User avatar" />
      <time>{formatDate('2024-03-01')}</time>
      <span className={'dot dot-' + pickColor('open')} />
    </form>
  );
}
