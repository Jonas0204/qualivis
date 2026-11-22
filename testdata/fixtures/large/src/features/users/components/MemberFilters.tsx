import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Modal } from '../../../ui/Modal/Modal';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { MemberExportDialog } from '../dialogs/MemberExportDialog';
import { MemberAdvancedFields } from '../forms/MemberAdvancedFields';
import type { Member, MemberInput } from '../types';
import { MemberAttachmentItem } from './MemberAttachmentItem';
import { MemberAttachments } from './MemberAttachments';
import { MemberNotes } from './MemberNotes';

type MemberFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export function MemberFilters({ value, onChange, onSubmit }: MemberFiltersProps) {
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="member-filters">
      <MemberAttachments items={[]} />
      {open && <MemberExportDialog onClose={handleClose} />}
      <MemberAdvancedFields />
      <MemberNotes items={[]} />
      <MemberAttachmentItem />
      <StatCard variant="ghost" />
      <Modal />
      <TableRow variant="ghost" />
      <UserAvatar title="User avatar" />
      {renderEmpty()}
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </form>
  );
}
