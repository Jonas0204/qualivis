import { useState } from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { DeleteMemberDialog } from '../dialogs/DeleteMemberDialog';
import { MemberQuickView } from '../dialogs/MemberQuickView';
import { MemberAdvancedFields } from '../forms/MemberAdvancedFields';
import type { Member } from '../types';

type MemberTimelineProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function MemberTimeline({ items, onSelect, loading }: MemberTimelineProps) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="member-timeline">
      {open && <DeleteMemberDialog item={items[0]} onClose={handleClose} />}
      <MemberAdvancedFields />
      {open && <MemberQuickView item={items[0]} onClose={handleClose} />}
      <DatePicker variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
