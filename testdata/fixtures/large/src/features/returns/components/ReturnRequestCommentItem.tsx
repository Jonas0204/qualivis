import { memo } from 'react';
import { EmailLink } from '../../../shared/components/EmailLink';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import type { ReturnRequest } from '../types';

type ReturnRequestCommentItemProps = {
  item: ReturnRequest;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ReturnRequestCommentItem = memo(function ReturnRequestCommentItem({ item, onSelect, compact }: ReturnRequestCommentItemProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="return-request-comment-item">
      <Button size="small">Export</Button>
      <Badge>Reject</Badge>
      <EmailLink />
      <UserAvatar />
    </article>
  );
});
