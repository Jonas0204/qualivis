import { useState } from 'react';
import { Menu } from '../../../ui/Menu/Menu';
import { ArchiveCustomerDialog } from '../dialogs/ArchiveCustomerDialog';
import { CustomerQuickView } from '../dialogs/CustomerQuickView';
import type { Customer } from '../types';
import { CustomerActionsMenu } from './CustomerActionsMenu';
import { CustomerCommentItem } from './CustomerCommentItem';
import { CustomerComments } from './CustomerComments';
import { CustomerSummary } from './CustomerSummary';

type CustomerTimelineProps = {
  items: Customer[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function CustomerTimeline({ items, onSelect, loading }: CustomerTimelineProps) {
  const [open, setOpen] = useState(false);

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
    <section className="customer-timeline">
      {open && <ArchiveCustomerDialog item={items[0]} onClose={handleClose} />}
      {open && <CustomerQuickView item={items[0]} onClose={handleClose} />}
      <CustomerComments items={items} />
      {items.map(item => (
        <CustomerSummary key={item.id} item={item} />
      ))}
      <CustomerActionsMenu />
      <CustomerCommentItem item={items[0]} />
      <Menu />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
