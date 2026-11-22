import { useState } from 'react';
import { UserName } from '../../../shared/components/UserName';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { FormField } from '../../../ui/FormField/FormField';
import { ArchiveCustomerDialog } from '../dialogs/ArchiveCustomerDialog';
import type { Customer } from '../types';

type CustomerStatsProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CustomerStats({ item, onSelect, compact }: CustomerStatsProps) {
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="customer-stats">
      {open && <ArchiveCustomerDialog item={item} onClose={handleClose} />}
      <Avatar />
      <FormField variant="ghost" />
      <UserName />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </article>
  );
}
