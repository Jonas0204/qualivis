import { useState } from 'react';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Icon } from '../../../ui/Icon/Icon';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { Stack } from '../../../ui/Stack/Stack';
import { MemberQuickView } from '../dialogs/MemberQuickView';
import type { Member } from '../types';
import { MemberSummary } from './MemberSummary';

type MemberActivityPanelProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function MemberActivityPanel({ items, onSelect, loading }: MemberActivityPanelProps) {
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
    <section className="member-activity-panel">
      {open && <MemberQuickView item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <MemberSummary key={item.id} item={item} />
      ))}
      <Stack size="small" />
      <Icon variant="ghost" />
      <Pagination />
      <StatusBadge title="Status badge" />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
