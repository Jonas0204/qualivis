import { useState } from 'react';
import { Geocoder } from '../../../shared/components/Geocoder';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Icon } from '../../../ui/Icon/Icon';
import { CustomerImportDialog } from '../dialogs/CustomerImportDialog';
import type { Customer } from '../types';
import { CustomerCard } from './CustomerCard';
import { CustomerComments } from './CustomerComments';
import { CustomerMetaList } from './CustomerMetaList';
import { CustomerStatusBadge } from './CustomerStatusBadge';

type CustomerTimelineProps = {
  items: Customer[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function CustomerTimeline({ items, onSelect, loading }: CustomerTimelineProps) {
  const [open, setOpen] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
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
    <section className="customer-timeline">
      <CustomerComments items={items} />
      {items.map(item => (
        <CustomerCard key={item.id} item={item} />
      ))}
      {items.map(item => (
        <CustomerMetaList key={item.id} item={item} />
      ))}
      {open && <CustomerImportDialog item={items[0]} onClose={handleClose} />}
      <CustomerStatusBadge label="Customer status badge" />
      <Icon />
      <UserAvatar title="User avatar" />
      <Geocoder />
      {renderEmpty()}
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
