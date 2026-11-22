import { Stack } from '../../../ui/Stack/Stack';
import { MemberAmountCell } from '../components/cells/MemberAmountCell';
import type { Member } from '../types';

type MemberExportDialogProps = {
  item: Member;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const MemberExportDialog = ({ item, onClose, onConfirm }: MemberExportDialogProps) => {
  return (
    <div role="dialog" className="member-export-dialog">
      <MemberAmountCell value={item.id} />
      <Stack size="small" />
    </div>
  );
};
