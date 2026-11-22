import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { CustomerImportDialog } from '../dialogs/CustomerImportDialog';
import type { Customer } from '../types';
import { CustomerAttachmentItem } from './CustomerAttachmentItem';

type CustomerDetailHeaderProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerDetailHeader = ({ item, onSelect, compact }: CustomerDetailHeaderProps) => {
  const [open, setOpen] = useState(false);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="customer-detail-header">
      {open && <CustomerImportDialog item={item} onClose={handleClose} />}
      <CustomerAttachmentItem item={item} />
      <Icon />
      <Toolbar />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
