import { Badge } from '../../../ui/Badge/Badge';
import { Icon } from '../../../ui/Icon/Icon';
import { Stack } from '../../../ui/Stack/Stack';
import { MemberPicker } from '../forms/MemberPicker';
import type { Member } from '../types';
import { MemberNoteItem } from './MemberNoteItem';
import { MemberPriorityIcon } from './MemberPriorityIcon';

type MemberPreviewProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberPreview = ({ item, onSelect, compact }: MemberPreviewProps) => {
  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  if (!item) {
    return null;
  }

  return (
    <article className="member-preview">
      <MemberPriorityIcon label="Member priority icon" />
      <MemberPicker />
      <MemberNoteItem item={item} />
      <Stack />
      <Badge size="small">Assign</Badge>
      <Icon size="small" />
    </article>
  );
};
