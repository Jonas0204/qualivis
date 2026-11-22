import { useState } from 'react';
import { Alert } from '../../ui/Alert/Alert';
import { Heading } from '../../ui/Heading/Heading';
import { Spinner } from '../../ui/Spinner/Spinner';

type UserAvatarProps = {
  title?: string;
  compact?: boolean;
};

export function UserAvatar({ title, compact }: UserAvatarProps) {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div className="user-avatar">
      <Heading variant="secondary">Download</Heading>
      <Spinner />
      <Alert size="small">Filter</Alert>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
