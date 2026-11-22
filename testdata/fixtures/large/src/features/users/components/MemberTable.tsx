import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { DeleteMemberDialog } from '../dialogs/DeleteMemberDialog';
import { MemberGeneralFields } from '../forms/MemberGeneralFields';
import type { Member } from '../types';
import { MemberActionsMenu } from './MemberActionsMenu';
import { MemberAvatar } from './MemberAvatar';
import { MemberComments } from './MemberComments';
import { MemberHistory } from './MemberHistory';

type MemberTableProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const MemberTable = ({ items, onSelect, loading }: MemberTableProps) => {
  const [open, setOpen] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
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
    <section className="member-table">
      {open && <DeleteMemberDialog item={items[0]} onClose={handleClose} />}
      <MemberHistory items={items} />
      <MemberGeneralFields />
      <MemberComments items={items} />
      <MemberAvatar label="Member avatar" />
      <MemberActionsMenu />
      <Button>Approve</Button>
      {renderEmpty()}
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
