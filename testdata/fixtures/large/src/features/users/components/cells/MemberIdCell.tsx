import { Icon } from '../../../../ui/Icon/Icon';
import { TextInput } from '../../../../ui/TextInput/TextInput';
import { MemberAttachmentItem } from '../MemberAttachmentItem';

type MemberIdCellProps = {
  value: string;
};

export function MemberIdCell({ value }: MemberIdCellProps) {
  return (
    <span className="member-id-cell">
      <MemberAttachmentItem />
      <Icon variant="ghost" />
      <TextInput variant="ghost" />
    </span>
  );
}
