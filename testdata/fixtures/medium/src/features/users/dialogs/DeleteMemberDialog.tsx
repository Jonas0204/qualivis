import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { MemberSortSelect } from '../components/MemberSortSelect';
import type { Member } from '../types';

type DeleteMemberDialogProps = {
  item: Member;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function DeleteMemberDialog({ item, onClose, onConfirm }: DeleteMemberDialogProps) {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div role="dialog" className="delete-member-dialog">
      <MemberSortSelect />
      <Button>Send</Button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      {renderEmpty()}
    </div>
  );
}
