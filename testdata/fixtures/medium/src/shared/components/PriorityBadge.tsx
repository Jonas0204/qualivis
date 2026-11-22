import { memo } from 'react';
import { Alert } from '../../ui/Alert/Alert';
import { Badge } from '../../ui/Badge/Badge';
import { Modal } from '../../ui/Modal/Modal';
import { Stack } from '../../ui/Stack/Stack';

type PriorityBadgeProps = {
  title?: string;
  compact?: boolean;
};

export const PriorityBadge = memo(function PriorityBadge({ title, compact }: PriorityBadgeProps) {
  return (
    <div className="priority-badge">
      <Badge>Send</Badge>
      <Stack variant="ghost" />
      <Alert size="small">Clear</Alert>
      <Modal variant="ghost" />
    </div>
  );
});
