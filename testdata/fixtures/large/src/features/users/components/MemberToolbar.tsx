import { useState } from 'react';
import { TagList } from '../../../shared/components/TagList';
import { Card } from '../../../ui/Card/Card';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { Text } from '../../../ui/Text/Text';
import { ArchiveMemberDialog } from '../dialogs/ArchiveMemberDialog';
import { DeleteMemberDialog } from '../dialogs/DeleteMemberDialog';
import { MemberOwnerCell } from './cells/MemberOwnerCell';
import { MemberHistoryItem } from './MemberHistoryItem';
import { MemberPreview } from './MemberPreview';
import { MemberRow } from './MemberRow';

type MemberToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function MemberToolbar({ onAction, disabled }: MemberToolbarProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="member-toolbar">
      {open && <ArchiveMemberDialog onClose={handleClose} />}
      {open && <DeleteMemberDialog onClose={handleClose} />}
      <MemberPreview />
      <MemberRow />
      <MemberOwnerCell value="–" />
      <MemberHistoryItem />
      <Text>Assign</Text>
      <Tabs variant="ghost" />
      <Card size="small" />
      <TagList items={[]} />
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
}
