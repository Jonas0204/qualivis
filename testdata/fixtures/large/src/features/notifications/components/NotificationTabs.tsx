import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { ConversationPreview } from '../../messaging/components/ConversationPreview';
import { NotificationImportDialog } from '../dialogs/NotificationImportDialog';
import { NotificationQuickView } from '../dialogs/NotificationQuickView';
import { NotificationSearchInput } from '../forms/NotificationSearchInput';
import { NotificationAttachments } from './NotificationAttachments';
import { NotificationHistoryItem } from './NotificationHistoryItem';

type NotificationTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const NotificationTabs = ({ onAction, disabled }: NotificationTabsProps) => {
  const [open, setOpen] = useState(false);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="notification-tabs">
      <NotificationAttachments items={[]} />
      {open && <NotificationImportDialog onClose={handleClose} />}
      {open && <NotificationQuickView onClose={handleClose} />}
      <NotificationSearchInput />
      <NotificationHistoryItem />
      <Card size="small" />
      <ConversationPreview />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
