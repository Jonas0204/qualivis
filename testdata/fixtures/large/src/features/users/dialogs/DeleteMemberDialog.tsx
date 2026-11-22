import { useState } from 'react';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { Select } from '../../../ui/Select/Select';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { MemberActionsMenu } from '../components/MemberActionsMenu';
import { MemberCommentItem } from '../components/MemberCommentItem';
import type { Member } from '../types';

type DeleteMemberDialogProps = {
  item: Member;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function DeleteMemberDialog({ item, onClose, onConfirm }: DeleteMemberDialogProps) {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div role="dialog" className="delete-member-dialog">
      <MemberCommentItem item={item} />
      <MemberActionsMenu />
      <StatCard />
      <KeyValueList size="small" />
      <Select variant="ghost" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {renderEmpty()}
    </div>
  );
}
