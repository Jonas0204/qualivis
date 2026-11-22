import { useState } from 'react';
import { Card } from '../../ui/Card/Card';
import { Link } from '../../ui/Link/Link';
import { Modal } from '../../ui/Modal/Modal';
import { Tooltip } from '../../ui/Tooltip/Tooltip';

type ChangeDiffProps = {
  title?: string;
  compact?: boolean;
};

export const ChangeDiff = ({ title, compact }: ChangeDiffProps) => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className="change-diff">
      <Modal size="small" />
      <Tooltip>Reject</Tooltip>
      <Link variant="secondary">Send</Link>
      <Card size="small" />
    </div>
  );
};
