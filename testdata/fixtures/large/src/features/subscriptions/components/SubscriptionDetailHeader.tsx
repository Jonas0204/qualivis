import { useState } from 'react';
import { AuditTrail } from '../../../shared/components/AuditTrail';
import { SortMenu } from '../../../shared/components/SortMenu';
import { Button } from '../../../ui/Button/Button';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { CustomerStatusBadge } from '../../customers/components/CustomerStatusBadge';
import { SubscriptionImportDialog } from '../dialogs/SubscriptionImportDialog';
import { SubscriptionPicker } from '../forms/SubscriptionPicker';
import type { Subscription } from '../types';
import { SubscriptionAttachments } from './SubscriptionAttachments';
import { SubscriptionEmptyState } from './SubscriptionEmptyState';
import { SubscriptionNoteItem } from './SubscriptionNoteItem';

type SubscriptionDetailHeaderProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function SubscriptionDetailHeader({ item, onSelect, compact }: SubscriptionDetailHeaderProps) {
  const [open, setOpen] = useState(false);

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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="subscription-detail-header">
      <SubscriptionEmptyState label="Subscription empty state" />
      {open && <SubscriptionImportDialog item={item} onClose={handleClose} />}
      <SubscriptionAttachments items={[item]} />
      <SubscriptionNoteItem item={item} />
      <SubscriptionPicker />
      <TableCell size="small" />
      <Button variant="secondary">Filter</Button>
      <AuditTrail items={[item]} />
      <SortMenu title="Sort menu" />
      <CustomerStatusBadge label="Customer status badge" />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
