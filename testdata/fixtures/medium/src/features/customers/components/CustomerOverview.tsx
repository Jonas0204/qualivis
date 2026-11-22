import { useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Stack } from '../../../ui/Stack/Stack';
import { DeleteCustomerDialog } from '../dialogs/DeleteCustomerDialog';
import { CustomerGeneralFields } from '../forms/CustomerGeneralFields';
import type { Customer } from '../types';
import { CustomerMetaList } from './CustomerMetaList';

type CustomerOverviewProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerOverview = ({ item, onSelect, compact }: CustomerOverviewProps) => {
  const [open, setOpen] = useState(false);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <article className="customer-overview">
      {open && <DeleteCustomerDialog item={item} onClose={handleClose} />}
      <CustomerMetaList item={item} />
      <CustomerGeneralFields />
      <Avatar size="small" />
      <Stack size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
