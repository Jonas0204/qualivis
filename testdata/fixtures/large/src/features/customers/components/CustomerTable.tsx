import { useState } from 'react';
import { ActivityFeed } from '../../../shared/components/ActivityFeed';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { DeleteCustomerDialog } from '../dialogs/DeleteCustomerDialog';
import type { Customer } from '../types';
import { CustomerAttachmentItem } from './CustomerAttachmentItem';
import { CustomerAttachments } from './CustomerAttachments';
import { CustomerLink } from './CustomerLink';

type CustomerTableProps = {
  items: Customer[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const CustomerTable = ({ items, onSelect, loading }: CustomerTableProps) => {
  const [open, setOpen] = useState(false);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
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
    <section className="customer-table">
      <CustomerAttachments items={items} />
      {open && <DeleteCustomerDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <CustomerAttachmentItem key={item.id} item={item} />
      ))}
      <CustomerLink label="Customer link" />
      <Button variant="secondary">Approve</Button>
      <ActivityFeed items={items} />
      <UserAvatar />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
