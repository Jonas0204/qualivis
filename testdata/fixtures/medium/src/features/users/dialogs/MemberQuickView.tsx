import { Stack } from '../../../ui/Stack/Stack';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { MemberSortSelect } from '../components/MemberSortSelect';
import type { Member } from '../types';

type MemberQuickViewProps = {
  item: Member;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function MemberQuickView({ item, onClose, onConfirm }: MemberQuickViewProps) {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="member-quick-view">
      <MemberSortSelect />
      <TableCell size="small" />
      <Stack size="small" />
      {renderEmpty()}
    </div>
  );
}
