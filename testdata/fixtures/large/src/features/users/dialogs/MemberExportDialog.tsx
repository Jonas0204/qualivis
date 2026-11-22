import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { MemberTagChip } from '../components/MemberTagChip';
import { MemberPicker } from '../forms/MemberPicker';
import { MemberSearchInput } from '../forms/MemberSearchInput';
import type { Member } from '../types';

type MemberExportDialogProps = {
  item: Member;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const MemberExportDialog = ({ item, onClose, onConfirm }: MemberExportDialogProps) => {
  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="member-export-dialog">
      <MemberPicker />
      <MemberSearchInput />
      <MemberTagChip label="Member tag chip" />
      <DropdownMenu size="small" />
    </div>
  );
};
