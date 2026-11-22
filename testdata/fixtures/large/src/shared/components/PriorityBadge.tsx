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
      <Badge>Download</Badge>
      <Stack />
      <Alert variant="secondary">Share</Alert>
      <Modal />
    </div>
  );
});
