import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Inline } from '../../../ui/Inline/Inline';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { ReviewQuickView } from '../dialogs/ReviewQuickView';
import { ReviewAttachmentItem } from './ReviewAttachmentItem';
import { ReviewCard } from './ReviewCard';
import { ReviewPriorityIcon } from './ReviewPriorityIcon';

type ReviewBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const ReviewBulkActions = ({ onAction, disabled }: ReviewBulkActionsProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="review-bulk-actions">
      {open && <ReviewQuickView onClose={handleClose} />}
      <ReviewCard />
      <ReviewAttachmentItem />
      <ReviewPriorityIcon label="Review priority icon" />
      <Inline variant="ghost" />
      <Button>Send</Button>
      <KeyValueList variant="ghost" />
      <UserAvatar />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
