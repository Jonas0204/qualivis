import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Modal } from '../../../ui/Modal/Modal';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { MemberQuickView } from '../../users/dialogs/MemberQuickView';
import type { Role } from '../types';
import { RoleLink } from './RoleLink';
import { RoleTagChip } from './RoleTagChip';

type RoleNotesProps = {
  items: Role[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const RoleNotes = ({ items, onSelect, loading }: RoleNotesProps) => {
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
    <section className="role-notes">
      <RoleLink label="Role link" />
      <RoleTagChip label="Role tag chip" />
      <Modal />
      <TableCell />
      <UserAvatar title="User avatar" />
      {open && <MemberQuickView item={items[0]} onClose={handleClose} />}
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
