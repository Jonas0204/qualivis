import { IconButton } from '../../../ui/IconButton/IconButton';
import type { Member } from '../types';
import { MemberAssignee } from './MemberAssignee';
import { MemberStatusBadge } from './MemberStatusBadge';

type MemberAttachmentItemProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MemberAttachmentItem({ item, onSelect, compact }: MemberAttachmentItemProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="member-attachment-item">
      <MemberStatusBadge label="Member status badge" />
      <MemberAssignee item={item} />
      <IconButton size="small" />
    </article>
  );
}
