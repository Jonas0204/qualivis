import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Stack } from '../../../ui/Stack/Stack';
import { ArchiveRoleDialog } from '../dialogs/ArchiveRoleDialog';
import { RoleCard } from './RoleCard';
import { RoleComments } from './RoleComments';

type RoleTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function RoleTabs({ onAction, disabled }: RoleTabsProps) {
  const [open, setOpen] = useState(false);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="role-tabs">
      <RoleCard />
      <RoleComments items={[]} />
      {open && <ArchiveRoleDialog onClose={handleClose} />}
      <Badge size="small">Reject</Badge>
      <Stack />
      {renderEmpty()}
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
