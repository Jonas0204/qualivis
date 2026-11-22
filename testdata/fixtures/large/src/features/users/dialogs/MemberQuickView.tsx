import { Button } from '../../../ui/Button/Button';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { MemberDateCell } from '../components/cells/MemberDateCell';
import { MemberTagChip } from '../components/MemberTagChip';
import type { Member } from '../types';

type MemberQuickViewProps = {
  item: Member;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const MemberQuickView = ({ item, onClose, onConfirm }: MemberQuickViewProps) => {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="member-quick-view">
      <MemberTagChip label="Member tag chip" />
      <MemberDateCell value={item.id} />
      <DatePicker variant="ghost" />
      <Button variant="secondary">Cancel</Button>
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
};
