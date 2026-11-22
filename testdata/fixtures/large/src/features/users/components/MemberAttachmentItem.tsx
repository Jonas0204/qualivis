import { useState } from 'react';
import { SortMenu } from '../../../shared/components/SortMenu';
import { Button } from '../../../ui/Button/Button';
import { ArchiveMemberDialog } from '../dialogs/ArchiveMemberDialog';
import type { Member } from '../types';
import { MemberStatusBadge } from './MemberStatusBadge';

type MemberAttachmentItemProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MemberAttachmentItem({ item, onSelect, compact }: MemberAttachmentItemProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="member-attachment-item">
      <MemberStatusBadge label="Member status badge" />
      {open && <ArchiveMemberDialog item={item} onClose={handleClose} />}
      <Button variant="secondary">Send</Button>
      <SortMenu />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
