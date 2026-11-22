import { useState } from 'react';
import { CountrySelect } from '../../../shared/components/CountrySelect';
import { ExportButton } from '../../../shared/components/ExportButton';
import { Icon } from '../../../ui/Icon/Icon';
import { TicketExportDialog } from '../dialogs/TicketExportDialog';
import { TicketGeneralFields } from '../forms/TicketGeneralFields';
import type { Ticket } from '../types';
import { TicketAvatar } from './TicketAvatar';
import { TicketCard } from './TicketCard';
import { TicketEmptyState } from './TicketEmptyState';
import { TicketSkeletonRow } from './TicketSkeletonRow';

type TicketActivityPanelProps = {
  items: Ticket[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function TicketActivityPanel({ items, onSelect, loading }: TicketActivityPanelProps) {
  const [open, setOpen] = useState(false);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="ticket-activity-panel">
      {items.map(item => (
        <TicketCard key={item.id} item={item} />
      ))}
      {open && <TicketExportDialog item={items[0]} onClose={handleClose} />}
      <TicketGeneralFields />
      <TicketEmptyState label="Ticket empty state" />
      <TicketAvatar label="Ticket avatar" />
      <TicketSkeletonRow label="Ticket skeleton row" />
      <Icon />
      <CountrySelect />
      <ExportButton />
      <time>{formatDate('2024-03-01')}</time>
    </section>
  );
}
