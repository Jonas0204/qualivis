import { Icon } from '../../../ui/Icon/Icon';
import type { Member } from '../types';
import { MemberDateCell } from './cells/MemberDateCell';
import { MemberActionsMenu } from './MemberActionsMenu';
import { MemberAttachmentItem } from './MemberAttachmentItem';

type MemberSummaryProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MemberSummary({ item, onSelect, compact }: MemberSummaryProps) {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="member-summary">
      <MemberAttachmentItem item={item} />
      <MemberDateCell value={item.id} />
      <MemberActionsMenu />
      <Icon />
    </article>
  );
}
