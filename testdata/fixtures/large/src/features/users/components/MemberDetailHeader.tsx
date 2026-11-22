import { useState } from 'react';
import { SignaturePad } from '../../../shared/components/SignaturePad';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { ArchiveMemberDialog } from '../dialogs/ArchiveMemberDialog';
import { MemberExportDialog } from '../dialogs/MemberExportDialog';
import type { Member } from '../types';
import { MemberColumnToggle } from './MemberColumnToggle';

type MemberDetailHeaderProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberDetailHeader = ({ item, onSelect, compact }: MemberDetailHeaderProps) => {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <article className="member-detail-header">
      {open && <ArchiveMemberDialog item={item} onClose={handleClose} />}
      {open && <MemberExportDialog item={item} onClose={handleClose} />}
      <MemberColumnToggle />
      <Card />
      <Button size="small">Save</Button>
      <SignaturePad />
      <StatusBadge title="Status badge" />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
