import { useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';

type MemberLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function MemberLink({ label, size }: MemberLinkProps) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <span className="member-link">
      <Stack size="small" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </span>
  );
}
