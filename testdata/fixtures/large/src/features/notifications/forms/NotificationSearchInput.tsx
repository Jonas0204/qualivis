import { memo, useState } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { NotificationActionsMenu } from '../components/NotificationActionsMenu';
import type { Notification, NotificationInput } from '../types';

type NotificationSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: NotificationInput) => void;
};

export const NotificationSearchInput = memo(function NotificationSearchInput({ value, onChange, onSubmit }: NotificationSearchInputProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <form className="notification-search-input">
      <NotificationActionsMenu />
      <Tooltip>Refresh</Tooltip>
    </form>
  );
});
