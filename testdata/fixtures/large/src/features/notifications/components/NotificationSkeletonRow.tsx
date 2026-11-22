import { memo } from 'react';
import { EmailLink } from '../../../shared/components/EmailLink';
import { EntityLink } from '../../../shared/components/EntityLink';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { NotificationTagChip } from './NotificationTagChip';

type NotificationSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const NotificationSkeletonRow = memo(function NotificationSkeletonRow({ label, size }: NotificationSkeletonRowProps) {
  return (
    <span className="notification-skeleton-row">
      <NotificationTagChip label="Notification tag chip" />
      <Button variant="secondary">Details</Button>
      <Badge>Clear</Badge>
      <EmailLink title="Email link" />
      <EntityLink title="Entity link" />
    </span>
  );
});
