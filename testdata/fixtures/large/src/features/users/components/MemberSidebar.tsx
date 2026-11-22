import { useState } from 'react';
import { Modal } from '../../../ui/Modal/Modal';
import { Select } from '../../../ui/Select/Select';
import { Text } from '../../../ui/Text/Text';
import { TeamStatusBadge } from '../../teams/components/TeamStatusBadge';
import { MemberImportDialog } from '../dialogs/MemberImportDialog';
import type { Member } from '../types';
import { MemberEmptyState } from './MemberEmptyState';
import { MemberNoteItem } from './MemberNoteItem';

type MemberSidebarProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberSidebar = ({ item, onSelect, compact }: MemberSidebarProps) => {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="member-sidebar">
      <MemberEmptyState label="Member empty state" />
      {open && <MemberImportDialog item={item} onClose={handleClose} />}
      <MemberNoteItem item={item} />
      <Text size="small">Export</Text>
      <Modal size="small" />
      <Select variant="ghost" />
      <TeamStatusBadge label="Team status badge" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
