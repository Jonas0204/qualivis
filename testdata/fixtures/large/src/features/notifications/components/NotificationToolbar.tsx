import { useState } from 'react';
import { CommentBox } from '../../../shared/components/CommentBox';
import { FormField } from '../../../ui/FormField/FormField';
import { ArchiveNotificationDialog } from '../dialogs/ArchiveNotificationDialog';
import { NotificationAdvancedFields } from '../forms/NotificationAdvancedFields';
import { NotificationIdCell } from './cells/NotificationIdCell';
import { NotificationAttachments } from './NotificationAttachments';
import { NotificationMetaList } from './NotificationMetaList';
import { NotificationSortSelect } from './NotificationSortSelect';

type NotificationToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const NotificationToolbar = ({ onAction, disabled }: NotificationToolbarProps) => {
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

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
    <div role="toolbar" className="notification-toolbar">
      <NotificationAttachments items={[]} />
      {open && <ArchiveNotificationDialog onClose={handleClose} />}
      <NotificationAdvancedFields />
      <NotificationMetaList />
      <NotificationSortSelect />
      <NotificationIdCell value="–" />
      <FormField variant="ghost" />
      <CommentBox />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
