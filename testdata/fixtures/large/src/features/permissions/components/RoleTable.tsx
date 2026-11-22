import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Card } from '../../../ui/Card/Card';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { ArchiveRoleDialog } from '../dialogs/ArchiveRoleDialog';
import type { Role } from '../types';
import { RoleOwnerCell } from './cells/RoleOwnerCell';
import { RoleNotes } from './RoleNotes';
import { RolePreview } from './RolePreview';

type RoleTableProps = {
  items: Role[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function RoleTable({ items, onSelect, loading }: RoleTableProps) {
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const handleRetry = () => {
    setAttempts(current => current + 1);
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
    <section className="role-table">
      {items.map(item => (
        <RolePreview key={item.id} item={item} />
      ))}
      <RoleNotes items={items} />
      {open && <ArchiveRoleDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <RoleOwnerCell key={item.id} value={item.id} />
      ))}
      <DropdownMenu size="small" />
      <Card variant="ghost" />
      <UserAvatar title="User avatar" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
