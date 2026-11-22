import { KpiTile } from '../../../shared/components/KpiTile';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Notification } from '../types';
import { NotificationAvatar } from './NotificationAvatar';

type NotificationAttachmentItemProps = {
  item: Notification;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const NotificationAttachmentItem = ({ item, onSelect, compact }: NotificationAttachmentItemProps) => {
  if (!item) {
    return null;
  }

  return (
    <article className="notification-attachment-item">
      <NotificationAvatar label="Notification avatar" />
      <Tooltip>Save</Tooltip>
      <KpiTile />
    </article>
  );
};
